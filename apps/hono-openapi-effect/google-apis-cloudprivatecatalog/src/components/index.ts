import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const GoogleCloudPrivatecatalogV1beta1CatalogSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time when the catalog was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The description of the catalog.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The descriptive name of the catalog as it appears in UIs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The resource name of the target catalog, in the format of\n`catalogs/{catalog_id}'.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the catalog was last updated.',
    }),
  ),
})
  .annotate({
    description:
      'The readonly representation of a catalog computed with a given resource\ncontext.',
  })
  .annotate({ identifier: 'GoogleCloudPrivatecatalogV1beta1Catalog' })

export type GoogleCloudPrivatecatalogV1beta1Catalog = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1CatalogSchema
>

export const GoogleCloudPrivatecatalogV1beta1ProductSchema = Schema.Struct({
  assetType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The type of the product asset. It can be one of the\nfollowing values:\n\n* `google.deploymentmanager.Template`\n* `google.cloudprivatecatalog.ListingOnly`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time when the product was created.' }),
  ),
  displayMetadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Output only. The display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
    }),
  ),
  iconUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The icon URI of the product.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The resource name of the target product, in the format of\n`products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the product was last updated.',
    }),
  ),
})
  .annotate({
    description:
      'The readonly representation of a product computed with a given resource\ncontext.',
  })
  .annotate({ identifier: 'GoogleCloudPrivatecatalogV1beta1Product' })

export type GoogleCloudPrivatecatalogV1beta1Product = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1ProductSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema = Schema.Struct({
  catalogs: Schema.optionalKey(
    Schema.Array(GoogleCloudPrivatecatalogV1beta1CatalogSchema).annotate({
      description: 'The `Catalog`s computed from the resource context.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to SearchCatalogs that\nindicates from where listing should continue.\nThis field is optional.',
    }),
  ),
})
  .annotate({ description: 'Response message for PrivateCatalog.SearchCatalogs.' })
  .annotate({ identifier: 'GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse' })

export type GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to SearchProducts that\nindicates from where listing should continue.\nThis field is optional.',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(GoogleCloudPrivatecatalogV1beta1ProductSchema).annotate({
      description: 'The `Product` resources computed from the resource context.',
    }),
  ),
})
  .annotate({ description: 'Response message for PrivateCatalog.SearchProducts.' })
  .annotate({ identifier: 'GoogleCloudPrivatecatalogV1beta1SearchProductsResponse' })

export type GoogleCloudPrivatecatalogV1beta1SearchProductsResponse = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1VersionSchema = Schema.Struct({
  asset: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Output only. The asset which has been validated and is ready to be\nprovisioned. See\ngoogle.cloud.privatecatalogproducer.v1beta.Version.asset for details.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time when the version was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The user-supplied description of the version. Maximum of 256\ncharacters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the version was last updated.',
    }),
  ),
})
  .annotate({
    description:
      'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
  })
  .annotate({ identifier: 'GoogleCloudPrivatecatalogV1beta1Version' })

export type GoogleCloudPrivatecatalogV1beta1Version = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1VersionSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A pagination token returned from a previous call to SearchVersions that\nindicates from where the listing should continue.\nThis field is optional.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(GoogleCloudPrivatecatalogV1beta1VersionSchema).annotate({
      description: 'The `Version` resources computed from the resource context.',
    }),
  ),
})
  .annotate({ description: 'Response message for PrivateCatalog.SearchVersions.' })
  .annotate({ identifier: 'GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse' })

export type GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['json', 'media', 'proto']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('json')),
    ),
  ),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
