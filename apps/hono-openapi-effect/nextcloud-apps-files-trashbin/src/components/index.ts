import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({ undelete: Schema.Boolean, delete_from_trash: Schema.Boolean }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
