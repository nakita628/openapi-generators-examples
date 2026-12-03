import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const SharedUserSchema = Schema.Struct({
  '': Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'shared-user' })

export type SharedUser = Schema.Schema.Type<typeof SharedUserSchema>

export const StandarderrorSchema = Schema.Unknown.annotate({ identifier: 'standarderror' })

export type Standarderror = Schema.Schema.Type<typeof StandarderrorSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const TraitStandardErrors400Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(StandarderrorSchema)) },
  },
  description: '',
}
export const TraitStandardErrors401Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(StandarderrorSchema)) },
  },
  description: '',
}
export const TraitStandardErrors404Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(StandarderrorSchema)) },
  },
  description: '',
}
export const TraitStandardErrors500Response = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(StandarderrorSchema)) },
  },
  description: '',
}
