import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'address' })

export type Address = typeof AddressSchema.infer

export const ProfileSchema = type({
  'birthDate?': type('string').describe("Client's birth date in ISO 8601 format."),
  document: type('string').describe("Client's document."),
  documentType: type('string').describe('Type of document informed in `document`.'),
  email: type('string').describe("Client's email address."),
  firstName: type('string').describe("Client's first name."),
  lastName: type('string').describe("Client's last name."),
}).configure({ ref: 'profile' })

export type Profile = typeof ProfileSchema.infer

export const ProspectSchema = type('unknown').configure({ ref: 'prospect' })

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
}).configure({ ref: 'schema' })

export type Schema = typeof SchemaSchema.infer

export const AcceptParamsSchema = resolver(type('string'))
export const ContentTypeParamsSchema = resolver(type('string'))
export const AddressIdParamsSchema = resolver(type('string'))
export const AddressVersionIdParamsSchema = resolver(type('string'))
export const AlternativeKeyParamsSchema = resolver(type('string'))
export const OnBehalfOfParamsSchema = resolver(type('string'))
export const ProfileIdParamsSchema = resolver(type('string'))
export const ProfileVersionIdParamsSchema = resolver(type('string'))
export const ProspectIdParamsSchema = resolver(type('string'))
export const ReasonParamsSchema = resolver(type('string'))
export const TtlParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
