import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.Struct({
  administrativeAreaLevel1: Schema.String.annotate({
    description: 'Name of administrative area, such as the state or province.',
    jsonSchemaExamples: ['RJ'],
  }),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Two letter country code.', jsonSchemaExamples: ['BR'] }),
  ),
  countryName: Schema.String.annotate({
    description: 'Name of the address country.',
    jsonSchemaExamples: ['Brasil'],
  }),
  locality: Schema.String.annotate({
    description: 'Name of address locality, such as the city.',
    jsonSchemaExamples: ['Locality'],
  }),
  localityAreaLevel1: Schema.String.annotate({
    description: 'Name of the address locality area, such as the neighborhood or district.',
    jsonSchemaExamples: ['Locality area'],
  }),
  postalCode: Schema.String.annotate({
    description: 'Address postal code.',
    jsonSchemaExamples: ['20200-000'],
  }),
  route: Schema.String.annotate({
    description: 'Address route or street name.',
    jsonSchemaExamples: ['51'],
  }),
  streetNumber: Schema.String.annotate({
    description: 'Address street number.',
    jsonSchemaExamples: ['999'],
  }),
}).annotate({ identifier: 'address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const ProfileSchema = Schema.Struct({
  birthDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Client's birth date in ISO 8601 format.",
      jsonSchemaExamples: ['1925-11-17'],
    }),
  ),
  document: Schema.String.annotate({
    description: "Client's document.",
    jsonSchemaExamples: ['12345678900'],
  }),
  documentType: Schema.String.annotate({
    description: 'Type of document informed in `document`.',
    jsonSchemaExamples: ['CPF'],
  }),
  email: Schema.String.annotate({
    description: "Client's email address.",
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  firstName: Schema.String.annotate({
    description: "Client's first name.",
    jsonSchemaExamples: ['John'],
  }),
  lastName: Schema.String.annotate({
    description: "Client's last name.",
    jsonSchemaExamples: ['Doe'],
  }),
}).annotate({ identifier: 'profile' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const ProspectSchema = Schema.Unknown.annotate({ identifier: 'prospect' })

export type Prospect = Schema.Schema.Type<typeof ProspectSchema>

export const SchemaSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: "Schema's human readable description.",
    jsonSchemaExamples: ['This schema describes a b2c customer profile.'],
  }),
  documentTTL: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
      jsonSchemaExamples: [1825],
    }),
  ),
  properties: Schema.Struct({
    '{fieldName}': Schema.optionalKey(
      Schema.Struct({
        items: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
            jsonSchemaExamples: [{ type: 'string' }],
          }),
        ),
        pii: Schema.Boolean.annotate({
          description: 'Indicates whether property is Personal Identifiable Information.',
          jsonSchemaExamples: [true],
        }),
        sensitive: Schema.Boolean.annotate({
          description: 'Indicates whether property is sensitive data.',
          jsonSchemaExamples: [true],
        }),
        type: Schema.String.annotate({
          description: 'Schema property type.',
          jsonSchemaExamples: ['string'],
        }),
      }).annotate({
        description: 'Schema of any given field described in the `properties` field.',
      }),
    ),
  }).annotate({
    description:
      'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
  }),
  required: Schema.Array(
    Schema.String.annotate({ description: 'Key of a field that is rqeuired in the schema.' }),
  ).annotate({
    description: 'Schema required fields.',
    jsonSchemaExamples: [['firstName', 'lastName', 'email', 'document', 'documentType']],
  }),
  title: Schema.String.annotate({
    description: 'Schema title.',
    jsonSchemaExamples: ['Client profile schema'],
  }),
  type: Schema.String.annotate({ description: 'Schema type.', jsonSchemaExamples: ['object'] }),
  'v-indexed': Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: '',
      jsonSchemaExamples: [['email', 'document']],
    }),
  ),
  'v-unique': Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: '',
      jsonSchemaExamples: [['email', 'document']],
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Schema version.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ identifier: 'schema' })

export type SchemaType = Schema.Schema.Type<typeof SchemaSchema>

export const AcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['application/json'] })),
)
export const AddressIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
  ),
)
export const AddressVersionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
  ),
)
export const AlternativeKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['email'] })),
)
export const OnBehalfOfParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['johndoe@store.com'] })),
)
export const ProfileIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  ),
)
export const ProfileVersionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  ),
)
export const ProspectIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
  ),
)
export const ReasonParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] })),
)
export const TtlParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [365] }),
  ),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
