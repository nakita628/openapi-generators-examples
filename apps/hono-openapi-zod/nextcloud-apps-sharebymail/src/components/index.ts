import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({
    files_sharing: z
      .object({
        sharebymail: z.object({
          enabled: z.boolean(),
          send_password_by_mail: z.boolean(),
          upload_files_drop: z.object({ enabled: z.boolean() }),
          password: z.object({ enabled: z.boolean(), enforced: z.boolean() }),
          expire_date: z.object({ enabled: z.boolean(), enforced: z.boolean() }),
        }),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
