import { type } from 'arktype'

export const CapabilitiesSchema = type({ files: type({ comments: 'boolean' }) })

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer
