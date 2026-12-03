import { type } from 'arktype'

export const CapabilitiesSchema = type({
  files: type({ undelete: 'boolean', delete_from_trash: 'boolean' }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
