import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  systemtags: Schema.Struct({ enabled: Schema.Literal(true) }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
