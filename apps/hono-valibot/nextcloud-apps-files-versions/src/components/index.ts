import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  files: v.object({
    versioning: v.boolean(),
    version_labeling: v.boolean(),
    version_deletion: v.boolean(),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
