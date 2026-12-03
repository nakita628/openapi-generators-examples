import * as v from 'valibot'

export const SharedUserSchema = v.partial(v.object({ '': v.string(), username: v.string() }))

export type SharedUser = v.InferOutput<typeof SharedUserSchema>

export const StandarderrorSchema = v.any()

export type Standarderror = v.InferOutput<typeof StandarderrorSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const TraitStandardErrors400Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
export const TraitStandardErrors401Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
export const TraitStandardErrors404Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
export const TraitStandardErrors500Response = {
  content: { 'application/json': { schema: StandarderrorSchema } },
  description: '',
}
