import { Type, Codec, type Static } from 'typebox'

export const DeleteReaderResponseSchema = Type.Object(
  {},
  { description: 'Response to deleting a reader of a publication.' },
)

export type DeleteReaderResponse = Static<typeof DeleteReaderResponseSchema>

export const EntitlementSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'The detail field can carry a description of the SKU that corresponds to what the user has been granted access to. This description, which is opaque to Google, can be displayed in the Google user subscription console for users who linked the subscription to a Google Account. Max 80 character limit.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Required. Expiration time of the entitlement. Entitlements that have expired over 30 days will be purged. Required. LINT.IfChange(expire_time) The max expire_time is 398 days from now(). LINT.ThenChange(//depot/google3/java/com/google/subscribewithgoogle/accountlinking/subscriptionlink/service/config/protoconf.pi:max_expiry_age)',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'Required. The publication\'s product ID that the user has access to. This is the same product ID as can be found in Schema.org markup (http://schema.org/productID). E.g. "dailybugle.com:basic"',
      }),
    ),
    subscriptionToken: Type.Optional(
      Type.String({
        description:
          'A source-specific subscription token. This is an opaque string that the publisher provides to Google. This token is opaque and has no meaning to Google.',
      }),
    ),
  },
  { description: 'A single entitlement for a publication reader' },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const ReaderSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time the publication reader was created and associated with a Google user.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the reader. The last part of ppid in the resource name is the publisher provided id.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A reader of a publication.' },
)

export type Reader = Static<typeof ReaderSchema>

export const ReaderEntitlementsSchema = Type.Object(
  {
    entitlements: Type.Optional(
      Type.Array(EntitlementSchema, {
        description: 'All of the entitlements for a publication reader.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the singleton.',
        readOnly: true,
      }),
    ),
  },
  { description: "A singleton containing all of a reader's entitlements for a publication." },
)

export type ReaderEntitlements = Static<typeof ReaderEntitlementsSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
