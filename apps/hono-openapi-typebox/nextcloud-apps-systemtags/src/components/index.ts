import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  { systemtags: Type.Object({ enabled: Type.Literal(true) }) },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
