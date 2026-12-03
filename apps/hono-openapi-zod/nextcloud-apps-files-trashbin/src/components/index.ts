import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({ files: z.object({ undelete: z.boolean(), delete_from_trash: z.boolean() }) })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
