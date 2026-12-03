import * as z from 'zod'

export const SharedUserSchema = z.object({
  '': z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type SharedUser = z.infer<typeof SharedUserSchema>

export const StandarderrorSchema = z.any()

export type Standarderror = z.infer<typeof StandarderrorSchema>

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
