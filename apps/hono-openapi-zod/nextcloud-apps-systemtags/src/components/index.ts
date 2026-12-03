import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({ systemtags: z.object({ enabled: z.literal(true) }) })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
