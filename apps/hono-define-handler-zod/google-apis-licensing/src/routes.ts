import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const LicenseAssignmentSchema = z
  .object({
    etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
    kind: z
      .string()
      .default('licensing#licenseAssignment')
      .meta({
        description:
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
      })
      .exactOptional(),
    productName: z.string().meta({ description: 'Display Name of the product.' }).exactOptional(),
    selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
    skuId: z
      .string()
      .meta({
        description:
          "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
      })
      .exactOptional(),
    skuName: z
      .string()
      .meta({ description: 'Display Name of the sku of the product.' })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Representation of a license assignment.' })

export type LicenseAssignment = z.infer<typeof LicenseAssignmentSchema>

export const LicenseAssignmentInsertSchema = z
  .object({ userId: z.string().meta({ description: 'Email id of the user' }).exactOptional() })
  .meta({ description: 'Representation of a license assignment.' })

export type LicenseAssignmentInsert = z.infer<typeof LicenseAssignmentInsertSchema>

export const LicenseAssignmentListSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z
    .array(LicenseAssignmentSchema)
    .meta({ description: 'The LicenseAssignments in this page of results.' })
    .exactOptional(),
  kind: z
    .string()
    .default('licensing#licenseAssignmentList')
    .meta({ description: 'Identifies the resource as a collection of LicenseAssignments.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
    })
    .exactOptional(),
})

export type LicenseAssignmentList = z.infer<typeof LicenseAssignmentListSchema>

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

export const postAppsLicensingV1ProductProductIdSkuSkuIdUserHandler = defineHandler({
  param: z.object({ productId: z.string(), skuId: z.string() }),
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
  json: LicenseAssignmentInsertSchema,
  response: LicenseAssignmentSchema,
})

export const getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler = defineHandler({
  param: z.object({ productId: z.string(), skuId: z.string(), userId: z.string() }),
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
  response: LicenseAssignmentSchema,
})

export const putAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler = defineHandler({
  param: z.object({ productId: z.string(), skuId: z.string(), userId: z.string() }),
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
  json: LicenseAssignmentSchema,
  response: LicenseAssignmentSchema,
})

export const deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler = defineHandler({
  param: z.object({ productId: z.string(), skuId: z.string(), userId: z.string() }),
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
  response: EmptySchema,
})

export const patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler = defineHandler({
  param: z.object({ productId: z.string(), skuId: z.string(), userId: z.string() }),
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
  json: LicenseAssignmentSchema,
  response: LicenseAssignmentSchema,
})

export const getAppsLicensingV1ProductProductIdSkuSkuIdUsersHandler = defineHandler({
  param: z.object({ productId: z.string(), skuId: z.string() }),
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
    customerId: z.string(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: LicenseAssignmentListSchema,
})

export const getAppsLicensingV1ProductProductIdUsersHandler = defineHandler({
  param: z.object({ productId: z.string() }),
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
    customerId: z.string(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: LicenseAssignmentListSchema,
})
