import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CountrySchema = type({ value: 'string' })

export type Country = typeof CountrySchema.infer

export const PostalCodeSchema = type({ value: 'string' })

export type PostalCode = typeof PostalCodeSchema.infer

export const PublicSchema = type({ country: CountrySchema, postalCode: PostalCodeSchema })

export type Public = typeof PublicSchema.infer

export const CreatenewsessionRequestSchema = type({ public: PublicSchema })

export type CreatenewsessionRequest = typeof CreatenewsessionRequestSchema.infer

export const NewValueSchema = type({ value: 'string' })

export type NewValue = typeof NewValueSchema.infer

export const Public1Schema = type({ newValue: NewValueSchema })

export type Public1 = typeof Public1Schema.infer

export const EditsessionRequestSchema = type({ public: Public1Schema })

export type EditsessionRequest = typeof EditsessionRequestSchema.infer

export const ModifysessiongettingspecificparametersRequestSchema = type({ public: PublicSchema })

export type ModifysessiongettingspecificparametersRequest =
  typeof ModifysessiongettingspecificparametersRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSegmentsHandler = defineHandler({})

export const getSessionsHandler = defineHandler({
  query: { '~standard': type({ items: 'string' })['~standard'] },
})

export const postSessionsHandler = defineHandler({
  json: { '~standard': CreatenewsessionRequestSchema['~standard'] },
})

export const patchSessionsHandler = defineHandler({
  json: { '~standard': EditsessionRequestSchema['~standard'] },
})
