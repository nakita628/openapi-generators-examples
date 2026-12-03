import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudPrivatecatalogV1beta1CatalogSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the catalog was created.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Output only. The description of the catalog.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The descriptive name of the catalog as it appears in UIs.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. The resource name of the target catalog, in the format of\n`catalogs/{catalog_id}'.",
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the catalog was last updated.'),
      ),
    }),
  ),
  v.description(
    'The readonly representation of a catalog computed with a given resource\ncontext.',
  ),
)

export type GoogleCloudPrivatecatalogV1beta1Catalog = v.InferOutput<
  typeof GoogleCloudPrivatecatalogV1beta1CatalogSchema
>

export const GoogleCloudPrivatecatalogV1beta1ProductSchema = v.pipe(
  v.partial(
    v.object({
      assetType: v.pipe(
        v.string(),
        v.description(
          'Output only. The type of the product asset. It can be one of the\nfollowing values:\n\n* `google.deploymentmanager.Template`\n* `google.cloudprivatecatalog.ListingOnly`',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the product was created.'),
      ),
      displayMetadata: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Output only. The display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
        ),
      ),
      iconUri: v.pipe(v.string(), v.description('Output only. The icon URI of the product.')),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. The resource name of the target product, in the format of\n`products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog.",
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the product was last updated.'),
      ),
    }),
  ),
  v.description(
    'The readonly representation of a product computed with a given resource\ncontext.',
  ),
)

export type GoogleCloudPrivatecatalogV1beta1Product = v.InferOutput<
  typeof GoogleCloudPrivatecatalogV1beta1ProductSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      catalogs: v.pipe(
        v.array(GoogleCloudPrivatecatalogV1beta1CatalogSchema),
        v.description('The `Catalog`s computed from the resource context.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to SearchCatalogs that\nindicates from where listing should continue.\nThis field is optional.',
        ),
      ),
    }),
  ),
  v.description('Response message for PrivateCatalog.SearchCatalogs.'),
)

export type GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse = v.InferOutput<
  typeof GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to SearchProducts that\nindicates from where listing should continue.\nThis field is optional.',
        ),
      ),
      products: v.pipe(
        v.array(GoogleCloudPrivatecatalogV1beta1ProductSchema),
        v.description('The `Product` resources computed from the resource context.'),
      ),
    }),
  ),
  v.description('Response message for PrivateCatalog.SearchProducts.'),
)

export type GoogleCloudPrivatecatalogV1beta1SearchProductsResponse = v.InferOutput<
  typeof GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1VersionSchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Output only. The asset which has been validated and is ready to be\nprovisioned. See\ngoogle.cloud.privatecatalogproducer.v1beta.Version.asset for details.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the version was created.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Output only. The user-supplied description of the version. Maximum of 256\ncharacters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product.",
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the version was last updated.'),
      ),
    }),
  ),
  v.description(
    'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
  ),
)

export type GoogleCloudPrivatecatalogV1beta1Version = v.InferOutput<
  typeof GoogleCloudPrivatecatalogV1beta1VersionSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token returned from a previous call to SearchVersions that\nindicates from where the listing should continue.\nThis field is optional.',
        ),
      ),
      versions: v.pipe(
        v.array(GoogleCloudPrivatecatalogV1beta1VersionSchema),
        v.description('The `Version` resources computed from the resource context.'),
      ),
    }),
  ),
  v.description('Response message for PrivateCatalog.SearchVersions.'),
)

export type GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse = v.InferOutput<
  typeof GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.optional(v.picklist(['json', 'media', 'proto']), 'json')
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ resource: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    oauth_token: v.optional(v.string()),
    callback: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    key: v.optional(v.string()),
    access_token: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
    query: v.optional(v.string()),
  }),
})

export const getV1beta1ResourceProductsSearchHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    oauth_token: v.optional(v.string()),
    callback: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    key: v.optional(v.string()),
    access_token: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
    query: v.optional(v.string()),
  }),
})

export const getV1beta1ResourceVersionsSearchHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    oauth_token: v.optional(v.string()),
    callback: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
    key: v.optional(v.string()),
    access_token: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    fields: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
    query: v.optional(v.string()),
  }),
})
