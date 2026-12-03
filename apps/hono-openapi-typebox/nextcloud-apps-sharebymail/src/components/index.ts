import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  {
    files_sharing: Type.Optional(
      Type.Object({
        sharebymail: Type.Object({
          enabled: Type.Boolean(),
          send_password_by_mail: Type.Boolean(),
          upload_files_drop: Type.Object({ enabled: Type.Boolean() }),
          password: Type.Object({ enabled: Type.Boolean(), enforced: Type.Boolean() }),
          expire_date: Type.Object({ enabled: Type.Boolean(), enforced: Type.Boolean() }),
        }),
      }),
    ),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
