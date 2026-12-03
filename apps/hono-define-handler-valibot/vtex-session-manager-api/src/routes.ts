import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CountrySchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ examples: [{ value: 'BR' }] }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const PostalCodeSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ examples: [{ value: '12345' }] }),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const PublicSchema = v.pipe(
  v.object({ country: CountrySchema, postalCode: PostalCodeSchema }),
  v.metadata({ examples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] }),
)

export type Public = v.InferOutput<typeof PublicSchema>

export const CreatenewsessionRequestSchema = v.pipe(
  v.object({ public: PublicSchema }),
  v.metadata({
    examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  }),
)

export type CreatenewsessionRequest = v.InferOutput<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ examples: [{ value: 'patched' }] }),
)

export type NewValue = v.InferOutput<typeof NewValueSchema>

export const Public1Schema = v.pipe(
  v.object({ newValue: NewValueSchema }),
  v.metadata({ examples: [{ newValue: { value: 'patched' } }] }),
)

export type Public1 = v.InferOutput<typeof Public1Schema>

export const EditsessionRequestSchema = v.pipe(
  v.object({ public: Public1Schema }),
  v.metadata({ examples: [{ public: { newValue: { value: 'patched' } } }] }),
)

export type EditsessionRequest = v.InferOutput<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = v.pipe(
  v.object({ public: PublicSchema }),
  v.metadata({
    examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  }),
)

export type ModifysessiongettingspecificparametersRequest = v.InferOutput<
  typeof ModifysessiongettingspecificparametersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSegmentsHandler = defineHandler({})

export const getSessionsHandler = defineHandler({
  query: v.object({
    items: v.pipe(v.string(), v.metadata({ examples: ['namespace1.key1,namespace2.key2'] })),
  }),
})

export const postSessionsHandler = defineHandler({ json: CreatenewsessionRequestSchema })

export const patchSessionsHandler = defineHandler({ json: EditsessionRequestSchema })
