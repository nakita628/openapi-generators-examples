import { Type, type Static } from 'typebox'

export const SharedUserSchema = Type.Object({
  '': Type.Optional(Type.String()),
  username: Type.Optional(Type.String()),
})

export type SharedUser = Static<typeof SharedUserSchema>

export const StandarderrorSchema = Type.Any()

export type Standarderror = Static<typeof StandarderrorSchema>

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
