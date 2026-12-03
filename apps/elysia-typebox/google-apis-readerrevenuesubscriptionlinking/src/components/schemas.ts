import { t } from 'elysia'

export const DeleteReaderResponseSchema = t.Object(
  {},
  { description: 'Response to deleting a reader of a publication.' },
)

export const EntitlementSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description:
          'The detail field can carry a description of the SKU that corresponds to what the user has been granted access to. This description, which is opaque to Google, can be displayed in the Google user subscription console for users who linked the subscription to a Google Account. Max 80 character limit.',
      }),
    ),
    expireTime: t.Optional(
      t.String({
        description:
          'Required. Expiration time of the entitlement. Entitlements that have expired over 30 days will be purged. Required. LINT.IfChange(expire_time) The max expire_time is 398 days from now(). LINT.ThenChange(//depot/google3/java/com/google/subscribewithgoogle/accountlinking/subscriptionlink/service/config/protoconf.pi:max_expiry_age)',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'Required. The publication\'s product ID that the user has access to. This is the same product ID as can be found in Schema.org markup (http://schema.org/productID). E.g. "dailybugle.com:basic"',
      }),
    ),
    subscriptionToken: t.Optional(
      t.String({
        description:
          'A source-specific subscription token. This is an opaque string that the publisher provides to Google. This token is opaque and has no meaning to Google.',
      }),
    ),
  },
  { description: 'A single entitlement for a publication reader' },
)

export const ReaderSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time the publication reader was created and associated with a Google user.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the reader. The last part of ppid in the resource name is the publisher provided id.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A reader of a publication.' },
)

export const ReaderEntitlementsSchema = t.Object(
  {
    entitlements: t.Optional(
      t.Array(EntitlementSchema, {
        description: 'All of the entitlements for a publication reader.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name of the singleton.', readOnly: true }),
    ),
  },
  { description: "A singleton containing all of a reader's entitlements for a publication." },
)
