import * as v from 'valibot'

export const CapabilitiesSchema = v.partial(
  v.object({
    files_sharing: v.object({
      sharebymail: v.object({
        enabled: v.boolean(),
        send_password_by_mail: v.boolean(),
        upload_files_drop: v.object({ enabled: v.boolean() }),
        password: v.object({ enabled: v.boolean(), enforced: v.boolean() }),
        expire_date: v.object({ enabled: v.boolean(), enforced: v.boolean() }),
      }),
    }),
  }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
