import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  administrativeAreaLevel1: type('string').describe(
    'Name of administrative area, such as the state or province.',
  ),
  'countryCode?': type('string').describe('Two letter country code.'),
  countryName: type('string').describe('Name of the address country.'),
  locality: type('string').describe('Name of address locality, such as the city.'),
  localityAreaLevel1: type('string').describe(
    'Name of the address locality area, such as the neighborhood or district.',
  ),
  postalCode: type('string').describe('Address postal code.'),
  route: type('string').describe('Address route or street name.'),
  streetNumber: type('string').describe('Address street number.'),
})

export type Address = typeof AddressSchema.infer

export const ProfileSchema = type({
  'birthDate?': type('string').describe("Client's birth date in ISO 8601 format."),
  document: type('string').describe("Client's document."),
  documentType: type('string').describe('Type of document informed in `document`.'),
  email: type('string').describe("Client's email address."),
  firstName: type('string').describe("Client's first name."),
  lastName: type('string').describe("Client's last name."),
})

export type Profile = typeof ProfileSchema.infer

export const ProspectSchema = type('unknown')

export type Prospect = typeof ProspectSchema.infer

export const SchemaSchema = type({
  description: type('string').describe("Schema's human readable description."),
  'documentTTL?': type('number.integer').describe(
    'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
  ),
  properties: type({
    '{fieldName}?': type({
      'items?': type({}).describe(
        'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
      ),
      pii: type('boolean').describe(
        'Indicates whether property is Personal Identifiable Information.',
      ),
      sensitive: type('boolean').describe('Indicates whether property is sensitive data.'),
      type: type('string').describe('Schema property type.'),
    }).describe('Schema of any given field described in the `properties` field.'),
  }).describe(
    'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
  ),
  required: type(type('string').describe('Key of a field that is rqeuired in the schema.'))
    .array()
    .describe('Schema required fields.'),
  title: type('string').describe('Schema title.'),
  type: type('string').describe('Schema type.'),
  'v-indexed?': type('unknown[]').describe(''),
  'v-unique?': type('unknown[]').describe(''),
  'version?': type('number.integer').describe('Schema version.'),
})

export type Schema = typeof SchemaSchema.infer

export const AcceptParamsSchema = type('string')
export const ContentTypeParamsSchema = type('string')
export const AddressIdParamsSchema = type('string')
export const AddressVersionIdParamsSchema = type('string')
export const AlternativeKeyParamsSchema = type('string')
export const OnBehalfOfParamsSchema = type('string')
export const ProfileIdParamsSchema = type('string')
export const ProfileVersionIdParamsSchema = type('string')
export const ProspectIdParamsSchema = type('string')
export const ReasonParamsSchema = type('string')
export const TtlParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiStorageProfileSystemProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'ttl?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': ProfileSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiStorageProfileSystemProfilesSchemaHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SchemaSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const deleteApiStorageProfileSystemProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchApiStorageProfileSystemProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alternativeKey?': 'string',
      'ttl?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'birthDate?': 'unknown',
      'document?': 'unknown',
      'documentType?': 'unknown',
      'email?': 'unknown',
      'firstName?': 'unknown',
      'lastName?': 'unknown',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdAddressesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const postApiStorageProfileSystemProfilesProfileIdAddressesHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': AddressSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string', addressId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', addressId: 'string' })['~standard'] },
    query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const patchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler = defineHandler(
  {
    param: { '~standard': type({ profileId: 'string', addressId: 'string' })['~standard'] },
    query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'administrativeAreaLevel1?': 'unknown',
        'countryCode?': 'unknown',
        'countryName?': 'unknown',
        'locality?': 'unknown',
        'localityAreaLevel1?': 'unknown',
        'postalCode?': 'unknown',
        'route?': 'unknown',
        'streetNumber?': 'unknown',
      })['~standard'],
    },
    response: { '~standard': type({})['~standard'] },
  },
)

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', addressId: 'string' })['~standard'] },
    query: { '~standard': type({ reason: 'string', 'alternativeKey?': 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': type({})['~standard'] },
  })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ profileId: 'string', addressId: 'string', addressVersionId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ reason: 'string', 'alternativeKey?': 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': type({})['~standard'] },
  })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskHandler =
  defineHandler({
    param: {
      '~standard': type({ profileId: 'string', addressId: 'string', addressVersionId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ reason: 'string', 'alternativeKey?': 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': type({})['~standard'] },
  })

export const getApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const postApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdUnmaskHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  query: { '~standard': type({ reason: 'string', 'alternativeKey?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', profileVersionId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': type('unknown[]')['~standard'] },
  })

export const getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskHandler =
  defineHandler({
    param: { '~standard': type({ profileId: 'string', profileVersionId: 'string' })['~standard'] },
    query: { '~standard': type({ reason: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: { '~standard': type('unknown[]')['~standard'] },
  })

export const postApiStorageProfileSystemProspectsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': ProspectSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiStorageProfileSystemProspectsProspectIdHandler = defineHandler({
  param: { '~standard': type({ prospectId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})

export const deleteApiStorageProfileSystemProspectsProspectIdHandler = defineHandler({
  param: { '~standard': type({ prospectId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchApiStorageProfileSystemProspectsProspectIdHandler = defineHandler({
  param: { '~standard': type({ prospectId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiStorageProfileSystemProspectsProspectIdUnmaskHandler = defineHandler({
  param: { '~standard': type({ prospectId: 'string' })['~standard'] },
  query: { '~standard': type({ reason: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown[]')['~standard'] },
})
