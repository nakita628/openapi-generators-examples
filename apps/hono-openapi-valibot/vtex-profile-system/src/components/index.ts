import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.object({
    administrativeAreaLevel1: v.pipe(
      v.string(),
      v.description('Name of administrative area, such as the state or province.'),
      v.metadata({ examples: ['RJ'] }),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description('Two letter country code.'),
        v.metadata({ examples: ['BR'] }),
      ),
    ),
    countryName: v.pipe(
      v.string(),
      v.description('Name of the address country.'),
      v.metadata({ examples: ['Brasil'] }),
    ),
    locality: v.pipe(
      v.string(),
      v.description('Name of address locality, such as the city.'),
      v.metadata({ examples: ['Locality'] }),
    ),
    localityAreaLevel1: v.pipe(
      v.string(),
      v.description('Name of the address locality area, such as the neighborhood or district.'),
      v.metadata({ examples: ['Locality area'] }),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description('Address postal code.'),
      v.metadata({ examples: ['20200-000'] }),
    ),
    route: v.pipe(
      v.string(),
      v.description('Address route or street name.'),
      v.metadata({ examples: ['51'] }),
    ),
    streetNumber: v.pipe(
      v.string(),
      v.description('Address street number.'),
      v.metadata({ examples: ['999'] }),
    ),
  }),
  v.metadata({ ref: 'address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const ProfileSchema = v.pipe(
  v.object({
    birthDate: v.optional(
      v.pipe(
        v.string(),
        v.description("Client's birth date in ISO 8601 format."),
        v.metadata({ examples: ['1925-11-17'] }),
      ),
    ),
    document: v.pipe(
      v.string(),
      v.description("Client's document."),
      v.metadata({ examples: ['12345678900'] }),
    ),
    documentType: v.pipe(
      v.string(),
      v.description('Type of document informed in `document`.'),
      v.metadata({ examples: ['CPF'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description("Client's email address."),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description("Client's first name."),
      v.metadata({ examples: ['John'] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description("Client's last name."),
      v.metadata({ examples: ['Doe'] }),
    ),
  }),
  v.metadata({ ref: 'profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ProspectSchema = v.pipe(v.any(), v.metadata({ ref: 'prospect' }))

export type Prospect = v.InferOutput<typeof ProspectSchema>

export const SchemaSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.string(),
      v.description("Schema's human readable description."),
      v.metadata({ examples: ['This schema describes a b2c customer profile.'] }),
    ),
    documentTTL: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
        ),
        v.metadata({ examples: [1825] }),
      ),
    ),
    properties: v.pipe(
      v.partial(
        v.object({
          '{fieldName}': v.pipe(
            v.object({
              items: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
                  ),
                  v.metadata({ examples: [{ type: 'string' }] }),
                ),
              ),
              pii: v.pipe(
                v.boolean(),
                v.description('Indicates whether property is Personal Identifiable Information.'),
                v.metadata({ examples: [true] }),
              ),
              sensitive: v.pipe(
                v.boolean(),
                v.description('Indicates whether property is sensitive data.'),
                v.metadata({ examples: [true] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('Schema property type.'),
                v.metadata({ examples: ['string'] }),
              ),
            }),
            v.description('Schema of any given field described in the `properties` field.'),
          ),
        }),
      ),
      v.description(
        'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
      ),
    ),
    required: v.pipe(
      v.array(v.pipe(v.string(), v.description('Key of a field that is rqeuired in the schema.'))),
      v.description('Schema required fields.'),
      v.metadata({ examples: [['firstName', 'lastName', 'email', 'document', 'documentType']] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Schema title.'),
      v.metadata({ examples: ['Client profile schema'] }),
    ),
    type: v.pipe(v.string(), v.description('Schema type.'), v.metadata({ examples: ['object'] })),
    'v-indexed': v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(''),
        v.metadata({ examples: [['email', 'document']] }),
      ),
    ),
    'v-unique': v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(''),
        v.metadata({ examples: [['email', 'document']] }),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Schema version.'),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.metadata({ ref: 'schema' }),
)

export type Schema = v.InferOutput<typeof SchemaSchema>

export const AcceptParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
)
export const AddressIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] })),
)
export const AddressVersionIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] })),
)
export const AlternativeKeyParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['email'] })),
)
export const OnBehalfOfParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['johndoe@store.com'] })),
)
export const ProfileIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] })),
)
export const ProfileVersionIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] })),
)
export const ProspectIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] })),
)
export const ReasonParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
)
export const TtlParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [365] }),
  ),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
