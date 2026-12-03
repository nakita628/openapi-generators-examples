import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const LicenseAssignmentSchema = type({
  'etags?': type('string').describe('ETag of the resource.'),
  'kind?': type('string').describe(
    'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
  ),
  'productId?': type('string').describe(
    "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
  ),
  'productName?': type('string').describe('Display Name of the product.'),
  'selfLink?': type('string').describe('Link to this page.'),
  'skuId?': type('string').describe(
    "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
  ),
  'skuName?': type('string').describe('Display Name of the sku of the product.'),
  'userId?': type('string').describe(
    "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
  ),
})
  .describe('Representation of a license assignment.')
  .configure({ ref: 'LicenseAssignment' })

export type LicenseAssignment = typeof LicenseAssignmentSchema.infer

export const LicenseAssignmentInsertSchema = type({
  'userId?': type('string').describe('Email id of the user'),
})
  .describe('Representation of a license assignment.')
  .configure({ ref: 'LicenseAssignmentInsert' })

export type LicenseAssignmentInsert = typeof LicenseAssignmentInsertSchema.infer

export const LicenseAssignmentListSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(LicenseAssignmentSchema)
    .array()
    .describe('The LicenseAssignments in this page of results.'),
  'kind?': type('string').describe(
    'Identifies the resource as a collection of LicenseAssignments.',
  ),
  'nextPageToken?': type('string').describe(
    'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
  ),
}).configure({ ref: 'LicenseAssignmentList' })

export type LicenseAssignmentList = typeof LicenseAssignmentListSchema.infer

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
