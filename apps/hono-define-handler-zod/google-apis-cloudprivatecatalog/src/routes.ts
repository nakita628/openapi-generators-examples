import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudPrivatecatalogV1beta1CatalogSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the catalog was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Output only. The description of the catalog.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Output only. The descriptive name of the catalog as it appears in UIs.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The resource name of the target catalog, in the format of\n`catalogs/{catalog_id}'.",
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time when the catalog was last updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The readonly representation of a catalog computed with a given resource\ncontext.',
  })

export type GoogleCloudPrivatecatalogV1beta1Catalog = z.infer<
  typeof GoogleCloudPrivatecatalogV1beta1CatalogSchema
>

export const GoogleCloudPrivatecatalogV1beta1ProductSchema = z
  .object({
    assetType: z
      .string()
      .meta({
        description:
          'Output only. The type of the product asset. It can be one of the\nfollowing values:\n\n* `google.deploymentmanager.Template`\n* `google.cloudprivatecatalog.ListingOnly`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the product was created.' })
      .exactOptional(),
    displayMetadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Output only. The display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
      })
      .exactOptional(),
    iconUri: z
      .string()
      .meta({ description: 'Output only. The icon URI of the product.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The resource name of the target product, in the format of\n`products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog.",
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time when the product was last updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The readonly representation of a product computed with a given resource\ncontext.',
  })

export type GoogleCloudPrivatecatalogV1beta1Product = z.infer<
  typeof GoogleCloudPrivatecatalogV1beta1ProductSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema = z
  .object({
    catalogs: z
      .array(GoogleCloudPrivatecatalogV1beta1CatalogSchema)
      .meta({ description: 'The `Catalog`s computed from the resource context.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to SearchCatalogs that\nindicates from where listing should continue.\nThis field is optional.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PrivateCatalog.SearchCatalogs.' })

export type GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse = z.infer<
  typeof GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to SearchProducts that\nindicates from where listing should continue.\nThis field is optional.',
      })
      .exactOptional(),
    products: z
      .array(GoogleCloudPrivatecatalogV1beta1ProductSchema)
      .meta({ description: 'The `Product` resources computed from the resource context.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PrivateCatalog.SearchProducts.' })

export type GoogleCloudPrivatecatalogV1beta1SearchProductsResponse = z.infer<
  typeof GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1VersionSchema = z
  .object({
    asset: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Output only. The asset which has been validated and is ready to be\nprovisioned. See\ngoogle.cloud.privatecatalogproducer.v1beta.Version.asset for details.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the version was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Output only. The user-supplied description of the version. Maximum of 256\ncharacters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product.",
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time when the version was last updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
  })

export type GoogleCloudPrivatecatalogV1beta1Version = z.infer<
  typeof GoogleCloudPrivatecatalogV1beta1VersionSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token returned from a previous call to SearchVersions that\nindicates from where the listing should continue.\nThis field is optional.',
      })
      .exactOptional(),
    versions: z
      .array(GoogleCloudPrivatecatalogV1beta1VersionSchema)
      .meta({ description: 'The `Version` resources computed from the resource context.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PrivateCatalog.SearchVersions.' })

export type GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse = z.infer<
  typeof GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto']).default('json')
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool().default(true)
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    oauth_token: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    key: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
})

export const getV1beta1ResourceProductsSearchHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    oauth_token: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    key: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
})

export const getV1beta1ResourceVersionsSearchHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    oauth_token: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
    key: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
})
