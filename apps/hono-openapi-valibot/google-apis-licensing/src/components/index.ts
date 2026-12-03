import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const LicenseAssignmentSchema = v.pipe(
  v.pipe(
    v.object({
      etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
      kind: v.pipe(
        v.optional(v.string(), 'licensing#licenseAssignment'),
        v.description(
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        ),
      ),
      productId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
          ),
        ),
      ),
      productName: v.optional(v.pipe(v.string(), v.description('Display Name of the product.'))),
      selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
      skuId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
          ),
        ),
      ),
      skuName: v.optional(
        v.pipe(v.string(), v.description('Display Name of the sku of the product.')),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
          ),
        ),
      ),
    }),
    v.description('Representation of a license assignment.'),
  ),
  v.metadata({ ref: 'LicenseAssignment' }),
)

export type LicenseAssignment = v.InferOutput<typeof LicenseAssignmentSchema>

export const LicenseAssignmentInsertSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ userId: v.pipe(v.string(), v.description('Email id of the user')) })),
    v.description('Representation of a license assignment.'),
  ),
  v.metadata({ ref: 'LicenseAssignmentInsert' }),
)

export type LicenseAssignmentInsert = v.InferOutput<typeof LicenseAssignmentInsertSchema>

export const LicenseAssignmentListSchema = v.pipe(
  v.object({
    etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
    items: v.optional(
      v.pipe(
        v.array(LicenseAssignmentSchema),
        v.description('The LicenseAssignments in this page of results.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'licensing#licenseAssignmentList'),
      v.description('Identifies the resource as a collection of LicenseAssignments.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'LicenseAssignmentList' }),
)

export type LicenseAssignmentList = v.InferOutput<typeof LicenseAssignmentListSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
