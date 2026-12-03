import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CountrySchema = type({ value: 'string' }).configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const PostalCodeSchema = type({ value: 'string' }).configure({ ref: 'PostalCode' })

export type PostalCode = typeof PostalCodeSchema.infer

export const PublicSchema = type({
  country: CountrySchema,
  postalCode: PostalCodeSchema,
}).configure({ ref: 'Public' })

export type Public = typeof PublicSchema.infer

export const CreatenewsessionRequestSchema = type({ public: PublicSchema }).configure({
  ref: 'CreatenewsessionRequest',
})

export type CreatenewsessionRequest = typeof CreatenewsessionRequestSchema.infer

export const NewValueSchema = type({ value: 'string' }).configure({ ref: 'NewValue' })

export type NewValue = typeof NewValueSchema.infer

export const Public1Schema = type({ newValue: NewValueSchema }).configure({ ref: 'Public1' })

export type Public1 = typeof Public1Schema.infer

export const EditsessionRequestSchema = type({ public: Public1Schema }).configure({
  ref: 'EditsessionRequest',
})

export type EditsessionRequest = typeof EditsessionRequestSchema.infer

export const ModifysessiongettingspecificparametersRequestSchema = type({
  public: PublicSchema,
}).configure({ ref: 'ModifysessiongettingspecificparametersRequest' })

export type ModifysessiongettingspecificparametersRequest =
  typeof ModifysessiongettingspecificparametersRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
