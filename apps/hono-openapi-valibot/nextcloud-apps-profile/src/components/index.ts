import * as v from 'valibot'

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const SharedResourceSchema = v.pipe(
  v.object({
    label: v.string(),
    text: v.string(),
    href: v.string(),
    img: v.string(),
    themedIcon: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'SharedResource' }),
)

export type SharedResource = v.InferOutput<typeof SharedResourceSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
