import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  { files: Type.Object({ undelete: Type.Boolean(), delete_from_trash: Type.Boolean() }) },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
