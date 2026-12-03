import { type } from 'arktype'

export const CapabilitiesSchema = type({
  files: type({ versioning: 'boolean', version_labeling: 'boolean', version_deletion: 'boolean' }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
