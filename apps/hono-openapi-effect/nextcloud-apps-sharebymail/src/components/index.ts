import { Schema } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files_sharing: Schema.optionalKey(
    Schema.Struct({
      sharebymail: Schema.Struct({
        enabled: Schema.Boolean,
        send_password_by_mail: Schema.Boolean,
        upload_files_drop: Schema.Struct({ enabled: Schema.Boolean }),
        password: Schema.Struct({ enabled: Schema.Boolean, enforced: Schema.Boolean }),
        expire_date: Schema.Struct({ enabled: Schema.Boolean, enforced: Schema.Boolean }),
      }),
    }),
  ),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
