import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SharedUserSchema = v.pipe(
  v.partial(v.object({ '': v.string(), username: v.string() })),
  v.metadata({ ref: 'shared-user' }),
)

export type SharedUser = v.InferOutput<typeof SharedUserSchema>

export const StandarderrorSchema = v.pipe(v.any(), v.metadata({ ref: 'standarderror' }))

export type Standarderror = v.InferOutput<typeof StandarderrorSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const TraitStandardErrors400Response = {
  content: { 'application/json': { schema: resolver(StandarderrorSchema) } },
  description: '',
}
export const TraitStandardErrors401Response = {
  content: { 'application/json': { schema: resolver(StandarderrorSchema) } },
  description: '',
}
export const TraitStandardErrors404Response = {
  content: { 'application/json': { schema: resolver(StandarderrorSchema) } },
  description: '',
}
export const TraitStandardErrors500Response = {
  content: { 'application/json': { schema: resolver(StandarderrorSchema) } },
  description: '',
}
