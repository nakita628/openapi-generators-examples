import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeleteReaderResponseSchema = z
  .object({})
  .meta({ description: 'Response to deleting a reader of a publication.' })

export type DeleteReaderResponse = z.infer<typeof DeleteReaderResponseSchema>

export const EntitlementSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'The detail field can carry a description of the SKU that corresponds to what the user has been granted access to. This description, which is opaque to Google, can be displayed in the Google user subscription console for users who linked the subscription to a Google Account. Max 80 character limit.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Required. Expiration time of the entitlement. Entitlements that have expired over 30 days will be purged. Required. LINT.IfChange(expire_time) The max expire_time is 398 days from now(). LINT.ThenChange(//depot/google3/java/com/google/subscribewithgoogle/accountlinking/subscriptionlink/service/config/protoconf.pi:max_expiry_age)',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'Required. The publication\'s product ID that the user has access to. This is the same product ID as can be found in Schema.org markup (http://schema.org/productID). E.g. "dailybugle.com:basic"',
      })
      .exactOptional(),
    subscriptionToken: z
      .string()
      .meta({
        description:
          'A source-specific subscription token. This is an opaque string that the publisher provides to Google. This token is opaque and has no meaning to Google.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single entitlement for a publication reader' })

export type Entitlement = z.infer<typeof EntitlementSchema>

export const ReaderSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Time the publication reader was created and associated with a Google user.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the reader. The last part of ppid in the resource name is the publisher provided id.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A reader of a publication.' })

export type Reader = z.infer<typeof ReaderSchema>

export const ReaderEntitlementsSchema = z
  .object({
    entitlements: z
      .array(EntitlementSchema)
      .meta({ description: 'All of the entitlements for a publication reader.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the singleton.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "A singleton containing all of a reader's entitlements for a publication." })

export type ReaderEntitlements = z.infer<typeof ReaderEntitlementsSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReaderEntitlementsSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: DeleteReaderResponseSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: ReaderEntitlementsSchema,
  response: ReaderEntitlementsSchema,
})
