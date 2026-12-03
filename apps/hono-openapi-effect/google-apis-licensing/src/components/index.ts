import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const LicenseAssignmentSchema = Schema.Struct({
  etags: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('licensing#licenseAssignment')),
  ).annotate({
    description:
      'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
  }),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
    }),
  ),
  productName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Name of the product.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link to this page.' })),
  skuId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
    }),
  ),
  skuName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Name of the sku of the product.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
    }),
  ),
})
  .annotate({ description: 'Representation of a license assignment.' })
  .annotate({ identifier: 'LicenseAssignment' })

export type LicenseAssignment = Schema.Schema.Type<typeof LicenseAssignmentSchema>

export const LicenseAssignmentInsertSchema = Schema.Struct({
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'Email id of the user' })),
})
  .annotate({ description: 'Representation of a license assignment.' })
  .annotate({ identifier: 'LicenseAssignmentInsert' })

export type LicenseAssignmentInsert = Schema.Schema.Type<typeof LicenseAssignmentInsertSchema>

export const LicenseAssignmentListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(LicenseAssignmentSchema).annotate({
      description: 'The LicenseAssignments in this page of results.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('licensing#licenseAssignmentList')),
  ).annotate({ description: 'Identifies the resource as a collection of LicenseAssignments.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
    }),
  ),
}).annotate({ identifier: 'LicenseAssignmentList' })

export type LicenseAssignmentList = Schema.Schema.Type<typeof LicenseAssignmentListSchema>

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

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/apps.licensing':
          'View and manage G Suite licenses for your domain',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/apps.licensing':
          'View and manage G Suite licenses for your domain',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
