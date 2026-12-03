import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({ files: v.object({ comments: v.boolean() }) }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
