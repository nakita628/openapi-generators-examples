import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CapabilitiesSchema = type({
  files: type({ versioning: 'boolean', version_labeling: 'boolean', version_deletion: 'boolean' }),
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
