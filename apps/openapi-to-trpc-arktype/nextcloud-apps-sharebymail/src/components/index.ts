import { type } from 'arktype'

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
})

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer
