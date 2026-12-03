import { type } from 'arktype'

export const CapabilitiesSchema = type({ systemtags: type({ enabled: 'true' }) })

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer
