import { defineHandler } from 'hono/factory'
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
}).annotate({
  description: 'The readonly representation of a catalog computed with a given resource\ncontext.',
})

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
}).annotate({
  description: 'The readonly representation of a product computed with a given resource\ncontext.',
})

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
}).annotate({ description: 'Response message for PrivateCatalog.SearchCatalogs.' })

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
}).annotate({ description: 'Response message for PrivateCatalog.SearchProducts.' })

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
}).annotate({
  description:
    'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
})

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
}).annotate({ description: 'Response message for PrivateCatalog.SearchVersions.' })

export type GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('json')),
)
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      oauth_token: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      alt: Schema.Literals(['json', 'media', 'proto']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      key: Schema.optionalKey(Schema.String),
      access_token: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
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
      quotaUser: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV1beta1ResourceProductsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      oauth_token: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      alt: Schema.Literals(['json', 'media', 'proto']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      key: Schema.optionalKey(Schema.String),
      access_token: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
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
      quotaUser: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV1beta1ResourceVersionsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      oauth_token: Schema.optionalKey(Schema.String),
      callback: Schema.optionalKey(Schema.String),
      alt: Schema.Literals(['json', 'media', 'proto']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      key: Schema.optionalKey(Schema.String),
      access_token: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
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
      quotaUser: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
})
