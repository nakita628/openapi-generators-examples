import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CapabilitiesSchema = type({
  'files_sharing?': type({
    sharebymail: type({
      enabled: 'boolean',
      send_password_by_mail: 'boolean',
      upload_files_drop: type({ enabled: 'boolean' }),
      password: type({ enabled: 'boolean', enforced: 'boolean' }),
      expire_date: type({ enabled: 'boolean', enforced: 'boolean' }),
    }),
  }),
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
