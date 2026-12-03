import * as z from 'zod'

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const SharedResourceSchema = z
  .object({
    label: z.string(),
    text: z.string(),
    href: z.string(),
    img: z.string(),
    themedIcon: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SharedResource' })

export type SharedResource = z.infer<typeof SharedResourceSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
