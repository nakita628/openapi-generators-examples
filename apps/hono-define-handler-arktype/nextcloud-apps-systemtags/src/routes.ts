import { type } from 'arktype'

export const CapabilitiesSchema = type({ systemtags: type({ enabled: 'true' }) })

export type Capabilities = typeof CapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
