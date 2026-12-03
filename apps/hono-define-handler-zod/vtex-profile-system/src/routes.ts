import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z.object({
  administrativeAreaLevel1: z
    .string()
    .meta({
      description: 'Name of administrative area, such as the state or province.',
      examples: ['RJ'],
    }),
  countryCode: z
    .string()
    .meta({ description: 'Two letter country code.', examples: ['BR'] })
    .exactOptional(),
  countryName: z
    .string()
    .meta({ description: 'Name of the address country.', examples: ['Brasil'] }),
  locality: z
    .string()
    .meta({ description: 'Name of address locality, such as the city.', examples: ['Locality'] }),
  localityAreaLevel1: z
    .string()
    .meta({
      description: 'Name of the address locality area, such as the neighborhood or district.',
      examples: ['Locality area'],
    }),
  postalCode: z.string().meta({ description: 'Address postal code.', examples: ['20200-000'] }),
  route: z.string().meta({ description: 'Address route or street name.', examples: ['51'] }),
  streetNumber: z.string().meta({ description: 'Address street number.', examples: ['999'] }),
})

export type Address = z.infer<typeof AddressSchema>

export const ProfileSchema = z.object({
  birthDate: z
    .string()
    .meta({ description: "Client's birth date in ISO 8601 format.", examples: ['1925-11-17'] })
    .exactOptional(),
  document: z.string().meta({ description: "Client's document.", examples: ['12345678900'] }),
  documentType: z
    .string()
    .meta({ description: 'Type of document informed in `document`.', examples: ['CPF'] }),
  email: z
    .string()
    .meta({ description: "Client's email address.", examples: ['john.doe@example.com'] }),
  firstName: z.string().meta({ description: "Client's first name.", examples: ['John'] }),
  lastName: z.string().meta({ description: "Client's last name.", examples: ['Doe'] }),
})

export type Profile = z.infer<typeof ProfileSchema>

export const ProspectSchema = z.any()

export type Prospect = z.infer<typeof ProspectSchema>

export const SchemaSchema = z.object({
  description: z
    .string()
    .meta({
      description: "Schema's human readable description.",
      examples: ['This schema describes a b2c customer profile.'],
    }),
  documentTTL: z
    .int()
    .meta({
      description:
        'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
      examples: [1825],
    })
    .exactOptional(),
  properties: z
    .object({
      '{fieldName}': z
        .object({
          items: z
            .object({})
            .meta({
              description:
                'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
              examples: [{ type: 'string' }],
            })
            .exactOptional(),
          pii: z
            .boolean()
            .meta({
              description: 'Indicates whether property is Personal Identifiable Information.',
              examples: [true],
            }),
          sensitive: z
            .boolean()
            .meta({
              description: 'Indicates whether property is sensitive data.',
              examples: [true],
            }),
          type: z.string().meta({ description: 'Schema property type.', examples: ['string'] }),
        })
        .meta({ description: 'Schema of any given field described in the `properties` field.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
    }),
  required: z
    .array(z.string().meta({ description: 'Key of a field that is rqeuired in the schema.' }))
    .meta({
      description: 'Schema required fields.',
      examples: [['firstName', 'lastName', 'email', 'document', 'documentType']],
    }),
  title: z.string().meta({ description: 'Schema title.', examples: ['Client profile schema'] }),
  type: z.string().meta({ description: 'Schema type.', examples: ['object'] }),
  'v-indexed': z
    .array(z.any())
    .meta({ description: '', examples: [['email', 'document']] })
    .exactOptional(),
  'v-unique': z
    .array(z.any())
    .meta({ description: '', examples: [['email', 'document']] })
    .exactOptional(),
  version: z
    .int()
    .meta({ description: 'Schema version.', examples: [1] })
    .exactOptional(),
})

export type Schema = z.infer<typeof SchemaSchema>

export const AcceptParamsSchema = z.string().meta({ examples: ['application/json'] })
export const ContentTypeParamsSchema = z.string().meta({ examples: ['application/json'] })
export const AddressIdParamsSchema = z
  .string()
  .meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] })
export const AddressVersionIdParamsSchema = z
  .string()
  .meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] })
export const AlternativeKeyParamsSchema = z.string().meta({ examples: ['email'] })
export const OnBehalfOfParamsSchema = z.string().meta({ examples: ['johndoe@store.com'] })
export const ProfileIdParamsSchema = z
  .string()
  .meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] })
export const ProfileVersionIdParamsSchema = z
  .string()
  .meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] })
export const ProspectIdParamsSchema = z
  .string()
  .meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] })
export const ReasonParamsSchema = z.string().meta({ examples: ['data-validation'] })
export const TtlParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [365] })

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiStorageProfileSystemProfilesHandler = defineHandler({
  query: z.object({
    ttl: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [365] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: ProfileSchema,
  response: z.object({}),
})

export const putApiStorageProfileSystemProfilesSchemaHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: SchemaSchema,
  response: z.object({}),
})

export const getApiStorageProfileSystemProfilesProfileIdHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})

export const deleteApiStorageProfileSystemProfilesProfileIdHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const patchApiStorageProfileSystemProfilesProfileIdHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
    ttl: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [365] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.object({
    birthDate: z.unknown().exactOptional(),
    document: z.unknown().exactOptional(),
    documentType: z.unknown().exactOptional(),
    email: z.unknown().exactOptional(),
    firstName: z.unknown().exactOptional(),
    lastName: z.unknown().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiStorageProfileSystemProfilesProfileIdAddressesHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})

export const postApiStorageProfileSystemProfilesProfileIdAddressesHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: AddressSchema,
  response: z.object({}),
})

export const getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
    addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.object({}),
})

export const deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler =
  defineHandler({
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
    }),
    query: z.object({
      alternativeKey: z
        .string()
        .meta({ examples: ['email'] })
        .exactOptional(),
    }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
  })

export const patchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler = defineHandler(
  {
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
    }),
    query: z.object({
      alternativeKey: z
        .string()
        .meta({ examples: ['email'] })
        .exactOptional(),
    }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
    json: z.object({
      administrativeAreaLevel1: z.unknown().exactOptional(),
      countryCode: z.unknown().exactOptional(),
      countryName: z.unknown().exactOptional(),
      locality: z.unknown().exactOptional(),
      localityAreaLevel1: z.unknown().exactOptional(),
      postalCode: z.unknown().exactOptional(),
      route: z.unknown().exactOptional(),
      streetNumber: z.unknown().exactOptional(),
    }),
    response: z.object({}),
  },
)

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskHandler =
  defineHandler({
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
    }),
    query: z.object({
      reason: z.string().meta({ examples: ['data-validation'] }),
      alternativeKey: z
        .string()
        .meta({ examples: ['email'] })
        .exactOptional(),
    }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.object({}),
  })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdHandler =
  defineHandler({
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      addressVersionId: z.string().meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
    }),
    query: z.object({
      reason: z.string().meta({ examples: ['data-validation'] }),
      alternativeKey: z
        .string()
        .meta({ examples: ['email'] })
        .exactOptional(),
    }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.object({}),
  })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskHandler =
  defineHandler({
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      addressVersionId: z.string().meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
    }),
    query: z.object({
      reason: z.string().meta({ examples: ['data-validation'] }),
      alternativeKey: z
        .string()
        .meta({ examples: ['email'] })
        .exactOptional(),
    }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.object({}),
  })

export const getApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})

export const postApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.any(),
  response: z.object({}),
})

export const deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const patchApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.any(),
  response: z.object({}),
})

export const getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.object({})),
})

export const getApiStorageProfileSystemProfilesProfileIdUnmaskHandler = defineHandler({
  param: z.object({
    profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
  }),
  query: z.object({
    reason: z.string().meta({ examples: ['data-validation'] }),
    alternativeKey: z
      .string()
      .meta({ examples: ['email'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})

export const getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdHandler =
  defineHandler({
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      profileVersionId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
    }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.array(z.any()),
  })

export const getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskHandler =
  defineHandler({
    param: z.object({
      profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      profileVersionId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
    }),
    query: z.object({ reason: z.string().meta({ examples: ['data-validation'] }) }),
    header: z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      accept: z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.array(z.any()),
  })

export const postApiStorageProfileSystemProspectsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: ProspectSchema,
  response: z.object({}),
})

export const getApiStorageProfileSystemProspectsProspectIdHandler = defineHandler({
  param: z.object({
    prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})

export const deleteApiStorageProfileSystemProspectsProspectIdHandler = defineHandler({
  param: z.object({
    prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const patchApiStorageProfileSystemProspectsProspectIdHandler = defineHandler({
  param: z.object({
    prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.any(),
  response: z.object({}),
})

export const getApiStorageProfileSystemProspectsProspectIdUnmaskHandler = defineHandler({
  param: z.object({
    prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
  }),
  query: z.object({ reason: z.string().meta({ examples: ['data-validation'] }) }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(z.any()),
})
