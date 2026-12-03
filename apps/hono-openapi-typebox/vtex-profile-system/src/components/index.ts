import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddressSchema = Type.Object(
  {
    administrativeAreaLevel1: Type.String({
      description: 'Name of administrative area, such as the state or province.',
      examples: ['RJ'],
    }),
    countryCode: Type.Optional(
      Type.String({ description: 'Two letter country code.', examples: ['BR'] }),
    ),
    countryName: Type.String({ description: 'Name of the address country.', examples: ['Brasil'] }),
    locality: Type.String({
      description: 'Name of address locality, such as the city.',
      examples: ['Locality'],
    }),
    localityAreaLevel1: Type.String({
      description: 'Name of the address locality area, such as the neighborhood or district.',
      examples: ['Locality area'],
    }),
    postalCode: Type.String({ description: 'Address postal code.', examples: ['20200-000'] }),
    route: Type.String({ description: 'Address route or street name.', examples: ['51'] }),
    streetNumber: Type.String({ description: 'Address street number.', examples: ['999'] }),
  },
  { ref: 'address' },
)

export type Address = Static<typeof AddressSchema>

export const ProfileSchema = Type.Object(
  {
    birthDate: Type.Optional(
      Type.String({
        description: "Client's birth date in ISO 8601 format.",
        examples: ['1925-11-17'],
      }),
    ),
    document: Type.String({ description: "Client's document.", examples: ['12345678900'] }),
    documentType: Type.String({
      description: 'Type of document informed in `document`.',
      examples: ['CPF'],
    }),
    email: Type.String({
      description: "Client's email address.",
      examples: ['john.doe@example.com'],
    }),
    firstName: Type.String({ description: "Client's first name.", examples: ['John'] }),
    lastName: Type.String({ description: "Client's last name.", examples: ['Doe'] }),
  },
  { ref: 'profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const ProspectSchema = Type.Any({ ref: 'prospect' })

export type Prospect = Static<typeof ProspectSchema>

export const SchemaSchema = Type.Object(
  {
    description: Type.String({
      description: "Schema's human readable description.",
      examples: ['This schema describes a b2c customer profile.'],
    }),
    documentTTL: Type.Optional(
      Type.Integer({
        description:
          'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
        examples: [1825],
      }),
    ),
    properties: Type.Object(
      {
        '{fieldName}': Type.Optional(
          Type.Object(
            {
              items: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
                    examples: [{ type: 'string' }],
                  },
                ),
              ),
              pii: Type.Boolean({
                description: 'Indicates whether property is Personal Identifiable Information.',
                examples: [true],
              }),
              sensitive: Type.Boolean({
                description: 'Indicates whether property is sensitive data.',
                examples: [true],
              }),
              type: Type.String({ description: 'Schema property type.', examples: ['string'] }),
            },
            { description: 'Schema of any given field described in the `properties` field.' },
          ),
        ),
      },
      {
        description:
          'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
      },
    ),
    required: Type.Array(
      Type.String({ description: 'Key of a field that is rqeuired in the schema.' }),
      {
        description: 'Schema required fields.',
        examples: [['firstName', 'lastName', 'email', 'document', 'documentType']],
      },
    ),
    title: Type.String({ description: 'Schema title.', examples: ['Client profile schema'] }),
    type: Type.String({ description: 'Schema type.', examples: ['object'] }),
    'v-indexed': Type.Optional(
      Type.Array(Type.Any(), { description: '', examples: [['email', 'document']] }),
    ),
    'v-unique': Type.Optional(
      Type.Array(Type.Any(), { description: '', examples: [['email', 'document']] }),
    ),
    version: Type.Optional(Type.Integer({ description: 'Schema version.', examples: [1] })),
  },
  { ref: 'schema' },
)

export type Schema = Static<typeof SchemaSchema>

export const AcceptParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json'] })),
)
export const AddressIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] })),
)
export const AddressVersionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] })),
)
export const AlternativeKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['email'] })),
)
export const OnBehalfOfParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['johndoe@store.com'] })),
)
export const ProfileIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] })),
)
export const ProfileVersionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] })),
)
export const ProspectIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] })),
)
export const ReasonParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['data-validation'] })),
)
export const TtlParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
