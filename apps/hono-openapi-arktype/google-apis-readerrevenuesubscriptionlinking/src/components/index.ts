import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DeleteReaderResponseSchema = type({})
  .describe('Response to deleting a reader of a publication.')
  .configure({ ref: 'DeleteReaderResponse' })

export type DeleteReaderResponse = typeof DeleteReaderResponseSchema.infer

export const EntitlementSchema = type({
  'detail?': type('string').describe(
    'The detail field can carry a description of the SKU that corresponds to what the user has been granted access to. This description, which is opaque to Google, can be displayed in the Google user subscription console for users who linked the subscription to a Google Account. Max 80 character limit.',
  ),
  'expireTime?': type('string').describe(
    'Required. Expiration time of the entitlement. Entitlements that have expired over 30 days will be purged. Required. LINT.IfChange(expire_time) The max expire_time is 398 days from now(). LINT.ThenChange(//depot/google3/java/com/google/subscribewithgoogle/accountlinking/subscriptionlink/service/config/protoconf.pi:max_expiry_age)',
  ),
  'productId?': type('string').describe(
    'Required. The publication\'s product ID that the user has access to. This is the same product ID as can be found in Schema.org markup (http://schema.org/productID). E.g. "dailybugle.com:basic"',
  ),
  'subscriptionToken?': type('string').describe(
    'A source-specific subscription token. This is an opaque string that the publisher provides to Google. This token is opaque and has no meaning to Google.',
  ),
})
  .describe('A single entitlement for a publication reader')
  .configure({ ref: 'Entitlement' })

export type Entitlement = typeof EntitlementSchema.infer

export const ReaderSchema = type({
  'createTime?': type('string').describe(
    'Output only. Time the publication reader was created and associated with a Google user.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the reader. The last part of ppid in the resource name is the publisher provided id.',
  ),
})
  .describe('A reader of a publication.')
  .configure({ ref: 'Reader' })

export type Reader = typeof ReaderSchema.infer

export const ReaderEntitlementsSchema = type({
  'entitlements?': type(EntitlementSchema)
    .array()
    .describe('All of the entitlements for a publication reader.'),
  'name?': type('string').describe('Output only. The resource name of the singleton.'),
})
  .describe("A singleton containing all of a reader's entitlements for a publication.")
  .configure({ ref: 'ReaderEntitlements' })

export type ReaderEntitlements = typeof ReaderEntitlementsSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
