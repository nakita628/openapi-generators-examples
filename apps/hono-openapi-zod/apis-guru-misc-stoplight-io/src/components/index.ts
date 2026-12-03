import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SharedUserSchema = z
  .object({ '': z.string().exactOptional(), username: z.string().exactOptional() })
  .meta({ ref: 'shared-user' })

export type SharedUser = z.infer<typeof SharedUserSchema>

export const StandarderrorSchema = z.any().meta({ ref: 'standarderror' })

export type Standarderror = z.infer<typeof StandarderrorSchema>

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
