import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CountrySchema = z.object({ value: z.string() }).meta({ examples: [{ value: 'BR' }] })

export type Country = z.infer<typeof CountrySchema>

export const PostalCodeSchema = z
  .object({ value: z.string() })
  .meta({ examples: [{ value: '12345' }] })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const PublicSchema = z
  .object({ country: CountrySchema, postalCode: PostalCodeSchema })
  .meta({ examples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] })

export type Public = z.infer<typeof PublicSchema>

export const CreatenewsessionRequestSchema = z
  .object({ public: PublicSchema })
  .meta({ examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }] })

export type CreatenewsessionRequest = z.infer<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = z
  .object({ value: z.string() })
  .meta({ examples: [{ value: 'patched' }] })

export type NewValue = z.infer<typeof NewValueSchema>

export const Public1Schema = z
  .object({ newValue: NewValueSchema })
  .meta({ examples: [{ newValue: { value: 'patched' } }] })

export type Public1 = z.infer<typeof Public1Schema>

export const EditsessionRequestSchema = z
  .object({ public: Public1Schema })
  .meta({ examples: [{ public: { newValue: { value: 'patched' } } }] })

export type EditsessionRequest = z.infer<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = z
  .object({ public: PublicSchema })
  .meta({ examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }] })

export type ModifysessiongettingspecificparametersRequest = z.infer<
  typeof ModifysessiongettingspecificparametersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSegmentsHandler = defineHandler({})

export const getSessionsHandler = defineHandler({
  query: z.object({ items: z.string().meta({ examples: ['namespace1.key1,namespace2.key2'] }) }),
})

export const postSessionsHandler = defineHandler({ json: CreatenewsessionRequestSchema })

export const patchSessionsHandler = defineHandler({ json: EditsessionRequestSchema })
