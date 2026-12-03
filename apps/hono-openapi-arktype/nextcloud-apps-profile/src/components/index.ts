import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const SharedResourceSchema = type({
  label: 'string',
  text: 'string',
  href: 'string',
  img: 'string',
  'themedIcon?': 'boolean',
}).configure({ ref: 'SharedResource' })

export type SharedResource = typeof SharedResourceSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
