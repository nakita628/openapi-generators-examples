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

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const LicenseAssignmentSchema = Type.Object(
  {
    etags: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        default: 'licensing#licenseAssignment',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          "A product's unique identifier. For more information about products in this version of the API, see Product and SKU IDs.",
      }),
    ),
    productName: Type.Optional(Type.String({ description: 'Display Name of the product.' })),
    selfLink: Type.Optional(Type.String({ description: 'Link to this page.' })),
    skuId: Type.Optional(
      Type.String({
        description:
          "A product SKU's unique identifier. For more information about available SKUs in this version of the API, see Products and SKUs.",
      }),
    ),
    skuName: Type.Optional(Type.String({ description: 'Display Name of the sku of the product.' })),
    userId: Type.Optional(
      Type.String({
        description:
          "The user's current primary email address. If the user's email address changes, use the new email address in your API requests. Since a `userId` is subject to change, do not use a `userId` value as a key for persistent data. This key could break if the current user's email address changes. If the `userId` is suspended, the license status changes.",
      }),
    ),
  },
  { ref: 'LicenseAssignment', description: 'Representation of a license assignment.' },
)

export type LicenseAssignment = Static<typeof LicenseAssignmentSchema>

export const LicenseAssignmentInsertSchema = Type.Object(
  { userId: Type.Optional(Type.String({ description: 'Email id of the user' })) },
  { ref: 'LicenseAssignmentInsert', description: 'Representation of a license assignment.' },
)

export type LicenseAssignmentInsert = Static<typeof LicenseAssignmentInsertSchema>

export const LicenseAssignmentListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
    items: Type.Optional(
      Type.Array(LicenseAssignmentSchema, {
        description: 'The LicenseAssignments in this page of results.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies the resource as a collection of LicenseAssignments.',
        default: 'licensing#licenseAssignmentList',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token that you must submit in a subsequent request to retrieve additional license results matching your query parameters. The `maxResults` query string is related to the `nextPageToken` since `maxResults` determines how many entries are returned on each next page.',
      }),
    ),
  },
  { ref: 'LicenseAssignmentList' },
)

export type LicenseAssignmentList = Static<typeof LicenseAssignmentListSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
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
