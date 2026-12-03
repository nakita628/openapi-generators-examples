import { type } from 'arktype'

export const SharedUserSchema = type({ '?': 'string', 'username?': 'string' })

export type SharedUser = typeof SharedUserSchema.infer

export const StandarderrorSchema = type('unknown')

export type Standarderror = typeof StandarderrorSchema.infer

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
