import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudPrivatecatalogV1beta1CatalogSchema = type({
  'createTime?': type('string').describe('Output only. The time when the catalog was created.'),
  'description?': type('string').describe('Output only. The description of the catalog.'),
  'displayName?': type('string').describe(
    'Output only. The descriptive name of the catalog as it appears in UIs.',
  ),
  'name?': type('string').describe(
    "Output only. The resource name of the target catalog, in the format of\n`catalogs/{catalog_id}'.",
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the catalog was last updated.',
  ),
}).describe('The readonly representation of a catalog computed with a given resource\ncontext.')

export type GoogleCloudPrivatecatalogV1beta1Catalog =
  typeof GoogleCloudPrivatecatalogV1beta1CatalogSchema.infer

export const GoogleCloudPrivatecatalogV1beta1ProductSchema = type({
  'assetType?': type('string').describe(
    'Output only. The type of the product asset. It can be one of the\nfollowing values:\n\n* `google.deploymentmanager.Template`\n* `google.cloudprivatecatalog.ListingOnly`',
  ),
  'createTime?': type('string').describe('Output only. The time when the product was created.'),
  'displayMetadata?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Output only. The display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
  ),
  'iconUri?': type('string').describe('Output only. The icon URI of the product.'),
  'name?': type('string').describe(
    "Output only. The resource name of the target product, in the format of\n`products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog.",
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the product was last updated.',
  ),
}).describe('The readonly representation of a product computed with a given resource\ncontext.')

export type GoogleCloudPrivatecatalogV1beta1Product =
  typeof GoogleCloudPrivatecatalogV1beta1ProductSchema.infer

export const GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema = type({
  'catalogs?': type(GoogleCloudPrivatecatalogV1beta1CatalogSchema)
    .array()
    .describe('The `Catalog`s computed from the resource context.'),
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to SearchCatalogs that\nindicates from where listing should continue.\nThis field is optional.',
  ),
}).describe('Response message for PrivateCatalog.SearchCatalogs.')

export type GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse =
  typeof GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema.infer

export const GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to SearchProducts that\nindicates from where listing should continue.\nThis field is optional.',
  ),
  'products?': type(GoogleCloudPrivatecatalogV1beta1ProductSchema)
    .array()
    .describe('The `Product` resources computed from the resource context.'),
}).describe('Response message for PrivateCatalog.SearchProducts.')

export type GoogleCloudPrivatecatalogV1beta1SearchProductsResponse =
  typeof GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema.infer

export const GoogleCloudPrivatecatalogV1beta1VersionSchema = type({
  'asset?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Output only. The asset which has been validated and is ready to be\nprovisioned. See\ngoogle.cloud.privatecatalogproducer.v1beta.Version.asset for details.',
  ),
  'createTime?': type('string').describe('Output only. The time when the version was created.'),
  'description?': type('string').describe(
    'Output only. The user-supplied description of the version. Maximum of 256\ncharacters.',
  ),
  'name?': type('string').describe(
    "Output only. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product.",
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the version was last updated.',
  ),
}).describe(
  'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
)

export type GoogleCloudPrivatecatalogV1beta1Version =
  typeof GoogleCloudPrivatecatalogV1beta1VersionSchema.infer

export const GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A pagination token returned from a previous call to SearchVersions that\nindicates from where the listing should continue.\nThis field is optional.',
  ),
  'versions?': type(GoogleCloudPrivatecatalogV1beta1VersionSchema)
    .array()
    .describe('The `Version` resources computed from the resource context.'),
}).describe('Response message for PrivateCatalog.SearchVersions.')

export type GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse =
  typeof GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 accessCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1ResourceCatalogsSearchHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'oauth_token?': 'string',
      'callback?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'key?': 'string',
      'access_token?': 'string',
      'upload_protocol?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'fields?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
})

export const getV1beta1ResourceProductsSearchHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'oauth_token?': 'string',
      'callback?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'key?': 'string',
      'access_token?': 'string',
      'upload_protocol?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'fields?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
})

export const getV1beta1ResourceVersionsSearchHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'oauth_token?': 'string',
      'callback?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'key?': 'string',
      'access_token?': 'string',
      'upload_protocol?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'fields?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
})
