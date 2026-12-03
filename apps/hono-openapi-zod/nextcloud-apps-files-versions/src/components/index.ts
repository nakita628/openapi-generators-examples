import * as z from 'zod'

export const CapabilitiesSchema = z
  .object({
    files: z.object({
      versioning: z.boolean(),
      version_labeling: z.boolean(),
      version_deletion: z.boolean(),
    }),
  })
  .meta({ ref: 'Capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
