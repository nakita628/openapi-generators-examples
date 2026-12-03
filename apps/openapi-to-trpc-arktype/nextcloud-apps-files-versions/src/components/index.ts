import { type } from 'arktype'

export const CapabilitiesSchema = type({
  files: type({ versioning: 'boolean', version_labeling: 'boolean', version_deletion: 'boolean' }),
})

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer
