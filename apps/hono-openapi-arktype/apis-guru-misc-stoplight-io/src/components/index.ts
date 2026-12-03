import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SharedUserSchema = type({ '?': 'string', 'username?': 'string' }).configure({
  ref: 'shared-user',
})

export type SharedUser = typeof SharedUserSchema.infer

export const StandarderrorSchema = type('unknown').configure({ ref: 'standarderror' })

export type Standarderror = typeof StandarderrorSchema.infer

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
