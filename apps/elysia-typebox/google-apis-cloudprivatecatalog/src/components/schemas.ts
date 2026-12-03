import { t } from 'elysia'

export const GoogleCloudPrivatecatalogV1beta1CatalogSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. The time when the catalog was created.' }),
    ),
    description: t.Optional(
      t.String({ description: 'Output only. The description of the catalog.' }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Output only. The descriptive name of the catalog as it appears in UIs.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Output only. The resource name of the target catalog, in the format of\n`catalogs/{catalog_id}'.",
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time when the catalog was last updated.' }),
    ),
  },
  {
    description:
      'The readonly representation of a catalog computed with a given resource\ncontext.',
  },
)

export const GoogleCloudPrivatecatalogV1beta1ProductSchema = t.Object(
  {
    assetType: t.Optional(
      t.String({
        description:
          'Output only. The type of the product asset. It can be one of the\nfollowing values:\n\n* `google.deploymentmanager.Template`\n* `google.cloudprivatecatalog.ListingOnly`',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time when the product was created.' }),
    ),
    displayMetadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Output only. The display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
      }),
    ),
    iconUri: t.Optional(t.String({ description: 'Output only. The icon URI of the product.' })),
    name: t.Optional(
      t.String({
        description:
          "Output only. The resource name of the target product, in the format of\n`products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog.",
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time when the product was last updated.' }),
    ),
  },
  {
    description:
      'The readonly representation of a product computed with a given resource\ncontext.',
  },
)

export const GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema = t.Object(
  {
    catalogs: t.Optional(
      t.Array(GoogleCloudPrivatecatalogV1beta1CatalogSchema, {
        description: 'The `Catalog`s computed from the resource context.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to SearchCatalogs that\nindicates from where listing should continue.\nThis field is optional.',
      }),
    ),
  },
  { description: 'Response message for PrivateCatalog.SearchCatalogs.' },
)

export const GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to SearchProducts that\nindicates from where listing should continue.\nThis field is optional.',
      }),
    ),
    products: t.Optional(
      t.Array(GoogleCloudPrivatecatalogV1beta1ProductSchema, {
        description: 'The `Product` resources computed from the resource context.',
      }),
    ),
  },
  { description: 'Response message for PrivateCatalog.SearchProducts.' },
)

export const GoogleCloudPrivatecatalogV1beta1VersionSchema = t.Object(
  {
    asset: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Output only. The asset which has been validated and is ready to be\nprovisioned. See\ngoogle.cloud.privatecatalogproducer.v1beta.Version.asset for details.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time when the version was created.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Output only. The user-supplied description of the version. Maximum of 256\ncharacters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Output only. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product.",
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time when the version was last updated.' }),
    ),
  },
  {
    description:
      'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
  },
)

export const GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token returned from a previous call to SearchVersions that\nindicates from where the listing should continue.\nThis field is optional.',
      }),
    ),
    versions: t.Optional(
      t.Array(GoogleCloudPrivatecatalogV1beta1VersionSchema, {
        description: 'The `Version` resources computed from the resource context.',
      }),
    ),
  },
  { description: 'Response message for PrivateCatalog.SearchVersions.' },
)
