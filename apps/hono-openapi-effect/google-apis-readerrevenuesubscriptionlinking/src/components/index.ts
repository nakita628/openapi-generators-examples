import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const DeleteReaderResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response to deleting a reader of a publication.' })
  .annotate({ identifier: 'DeleteReaderResponse' })

export type DeleteReaderResponse = Schema.Schema.Type<typeof DeleteReaderResponseSchema>

export const EntitlementSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The detail field can carry a description of the SKU that corresponds to what the user has been granted access to. This description, which is opaque to Google, can be displayed in the Google user subscription console for users who linked the subscription to a Google Account. Max 80 character limit.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Expiration time of the entitlement. Entitlements that have expired over 30 days will be purged. Required. LINT.IfChange(expire_time) The max expire_time is 398 days from now(). LINT.ThenChange(//depot/google3/java/com/google/subscribewithgoogle/accountlinking/subscriptionlink/service/config/protoconf.pi:max_expiry_age)',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The publication\'s product ID that the user has access to. This is the same product ID as can be found in Schema.org markup (http://schema.org/productID). E.g. "dailybugle.com:basic"',
    }),
  ),
  subscriptionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A source-specific subscription token. This is an opaque string that the publisher provides to Google. This token is opaque and has no meaning to Google.',
    }),
  ),
})
  .annotate({ description: 'A single entitlement for a publication reader' })
  .annotate({ identifier: 'Entitlement' })

export type Entitlement = Schema.Schema.Type<typeof EntitlementSchema>

export const ReaderSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time the publication reader was created and associated with a Google user.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the reader. The last part of ppid in the resource name is the publisher provided id.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A reader of a publication.' })
  .annotate({ identifier: 'Reader' })

export type Reader = Schema.Schema.Type<typeof ReaderSchema>

export const ReaderEntitlementsSchema = Schema.Struct({
  entitlements: Schema.optionalKey(
    Schema.Array(EntitlementSchema).annotate({
      description: 'All of the entitlements for a publication reader.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the singleton.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: "A singleton containing all of a reader's entitlements for a publication.",
  })
  .annotate({ identifier: 'ReaderEntitlements' })

export type ReaderEntitlements = Schema.Schema.Type<typeof ReaderEntitlementsSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
