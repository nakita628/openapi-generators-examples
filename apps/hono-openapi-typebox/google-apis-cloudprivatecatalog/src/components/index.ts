import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudPrivatecatalogV1beta1CatalogSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the catalog was created.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Output only. The description of the catalog.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The descriptive name of the catalog as it appears in UIs.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The resource name of the target catalog, in the format of\n`catalogs/{catalog_id}'.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the catalog was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudPrivatecatalogV1beta1Catalog',
    description:
      'The readonly representation of a catalog computed with a given resource\ncontext.',
  },
)

export type GoogleCloudPrivatecatalogV1beta1Catalog = Static<
  typeof GoogleCloudPrivatecatalogV1beta1CatalogSchema
>

export const GoogleCloudPrivatecatalogV1beta1ProductSchema = Type.Object(
  {
    assetType: Type.Optional(
      Type.String({
        description:
          'Output only. The type of the product asset. It can be one of the\nfollowing values:\n\n* `google.deploymentmanager.Template`\n* `google.cloudprivatecatalog.ListingOnly`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the product was created.' }),
    ),
    displayMetadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Output only. The display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
      }),
    ),
    iconUri: Type.Optional(
      Type.String({ description: 'Output only. The icon URI of the product.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The resource name of the target product, in the format of\n`products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the product was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudPrivatecatalogV1beta1Product',
    description:
      'The readonly representation of a product computed with a given resource\ncontext.',
  },
)

export type GoogleCloudPrivatecatalogV1beta1Product = Static<
  typeof GoogleCloudPrivatecatalogV1beta1ProductSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema = Type.Object(
  {
    catalogs: Type.Optional(
      Type.Array(GoogleCloudPrivatecatalogV1beta1CatalogSchema, {
        description: 'The `Catalog`s computed from the resource context.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to SearchCatalogs that\nindicates from where listing should continue.\nThis field is optional.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse',
    description: 'Response message for PrivateCatalog.SearchCatalogs.',
  },
)

export type GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponse = Static<
  typeof GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to SearchProducts that\nindicates from where listing should continue.\nThis field is optional.',
      }),
    ),
    products: Type.Optional(
      Type.Array(GoogleCloudPrivatecatalogV1beta1ProductSchema, {
        description: 'The `Product` resources computed from the resource context.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPrivatecatalogV1beta1SearchProductsResponse',
    description: 'Response message for PrivateCatalog.SearchProducts.',
  },
)

export type GoogleCloudPrivatecatalogV1beta1SearchProductsResponse = Static<
  typeof GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema
>

export const GoogleCloudPrivatecatalogV1beta1VersionSchema = Type.Object(
  {
    asset: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Output only. The asset which has been validated and is ready to be\nprovisioned. See\ngoogle.cloud.privatecatalogproducer.v1beta.Version.asset for details.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the version was created.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Output only. The user-supplied description of the version. Maximum of 256\ncharacters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the version was last updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudPrivatecatalogV1beta1Version',
    description:
      'The consumer representation of a version which is a child resource under a\n`Product` with asset data.',
  },
)

export type GoogleCloudPrivatecatalogV1beta1Version = Static<
  typeof GoogleCloudPrivatecatalogV1beta1VersionSchema
>

export const GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token returned from a previous call to SearchVersions that\nindicates from where the listing should continue.\nThis field is optional.',
      }),
    ),
    versions: Type.Optional(
      Type.Array(GoogleCloudPrivatecatalogV1beta1VersionSchema, {
        description: 'The `Version` resources computed from the resource context.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse',
    description: 'Response message for PrivateCatalog.SearchVersions.',
  },
)

export type GoogleCloudPrivatecatalogV1beta1SearchVersionsResponse = Static<
  typeof GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
        default: 'json',
      }),
    ),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
