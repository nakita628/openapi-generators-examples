import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppKeyItemsSchema = Schema.Struct({
  appKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'AppKey (Access Key in the license manager UI)' }),
  ),
  appToken: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'AppToken. For security reasons, should always be null.',
    }),
  ),
  createdIn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation date of the application key' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the application key' })),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the application key is active' }),
  ),
  isBlocked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the application key is blocked' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label of the application key' }),
  ),
}).annotate({ description: 'Object representing application keys' })

export type AppKeyItems = Schema.Schema.Type<typeof AppKeyItemsSchema>

export const LicenseItemsSchema = Schema.Struct({
  expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaDeprecated: true }),
  ),
  id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'ID of the category of the license' }),
  ),
  isPurchased: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the license is purchased' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the category of the license' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        domains: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
        ),
        endpoints: Schema.optionalKey(
          Schema.Struct({
            consoleUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
            ),
            webApiUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
            ),
          }).annotate({ jsonSchemaDeprecated: true }),
        ),
        id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the product' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the product' })),
      }).annotate({ description: 'Object representing products of licenses' }),
    ).annotate({ description: 'Array of products' }),
  ),
}).annotate({ description: 'Object representing licenses' })

export type LicenseItems = Schema.Schema.Type<typeof LicenseItemsSchema>

export const SiteItemsSchema = Schema.Struct({
  LV: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  aliases: Schema.optionalKey(Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  domains: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({ jsonSchemaDeprecated: true }),
  ),
  hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Hosts associated to the store' }),
  ),
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the store' })),
  logo: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  monetaryUnitId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaDeprecated: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Store name' })),
  tradingName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Trading name of the store' }),
  ),
}).annotate({ description: 'Object containing complete information from a store' })

export type SiteItems = Schema.Schema.Type<typeof SiteItemsSchema>

export const AccountResponseSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String.annotate({ description: 'Account name' })),
  address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Address of contact' }),
  ),
  appKey: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
      ),
      token: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
      ),
    }).annotate({
      description: 'Deprecated. Check appKeys object for all appKeys',
      jsonSchemaDeprecated: true,
    }),
  ),
  appKeys: Schema.optionalKey(
    Schema.Array(AppKeyItemsSchema).annotate({ description: 'Array of application keys' }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'City of contact' }),
  ),
  cnpj: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'CNPJ (Tax ID) of account' }),
  ),
  companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
  complement: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Additional address of contact' }),
  ),
  contact: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of the contact' })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the contact' })),
      phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone of the contact' })),
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Country of contact' }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the account was created' }),
  ),
  defaultUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  district: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Neighborhood of contact' }),
  ),
  hasLogo: Schema.optionalKey(Schema.Boolean.annotate({ description: 'If logo has been setup' })),
  haveParentAccount: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If it has a parent account' }),
  ),
  hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Hosts of all stores' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the account' })),
  inactivationDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date when the account was deactivated' }),
  ),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If account is active or not' }),
  ),
  isOperating: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If it is in production' }),
  ),
  licenses: Schema.optionalKey(
    Schema.Array(LicenseItemsSchema).annotate({ description: 'Licenses of the account' }),
  ),
  logo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Filename of account logo' }),
  ),
  lv: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Trading name' })),
  number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Number of the address of contact' }),
  ),
  operationDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date when the account went into production' }),
  ),
  parentAccountId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The ID of the parent account' }),
  ),
  parentAccountName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The name of the parent account' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Zip Code of contact' }),
  ),
  sites: Schema.optionalKey(
    Schema.Array(SiteItemsSchema).annotate({
      description: 'Array of objects representing a store',
    }),
  ),
  sponsor: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Email of the sponsor user' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the sponsor user' })),
      phone: Schema.optionalKey(
        Schema.String.annotate({ description: 'Phone of the sponsor user' }),
      ),
    }).annotate({ description: 'Object representing the sponsor user' }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'State/Province of contact' }),
  ),
  telephone: Schema.optionalKey(Schema.String.annotate({ description: 'Telephone of contact' })),
  tradingName: Schema.optionalKey(Schema.String.annotate({ description: 'Trading name' })),
}).annotate({ description: 'Successful response for `/api/vlm/account`' })

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const CreateUserRequestSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email of the user' }),
  name: Schema.String.annotate({ description: 'Name of the user' }),
}).annotate({ description: 'Request body for creating users' })

export type CreateUserRequest = Schema.Schema.Type<typeof CreateUserRequestSchema>

export const CreatenewappkeyRequestSchema = Schema.Struct({
  label: Schema.String.annotate({ description: 'Label for application key' }),
}).annotate({ description: 'Request body for creating new application key (/api/vlm/appkeys)' })

export type CreatenewappkeyRequest = Schema.Schema.Type<typeof CreatenewappkeyRequestSchema>

export const CreatenewappkeyResponseSchema = Schema.Struct({
  appKey: Schema.String.annotate({ description: 'AppKey (Access Key in the license manager UI)' }),
  appToken: Schema.String.annotate({ description: 'Secret of application key' }),
  createdIn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date of creation of application key' }),
  id: Schema.String.annotate({ description: 'ID of application key' }),
  isActive: Schema.Boolean.annotate({ description: 'If the application key is active' }),
  label: Schema.String.annotate({ description: 'Label for application key' }),
}).annotate({ description: 'Response body of sucessful call to /api/vlm/appkeys' })

export type CreatenewappkeyResponse = Schema.Schema.Type<typeof CreatenewappkeyResponseSchema>

export const GetappkeysfromaccountSchema = Schema.Struct({
  appKey: Schema.String.annotate({ description: 'AppKey (Access Key in the license manager UI)' }),
  createdIn: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date of creation of application key' }),
  id: Schema.String.annotate({ description: 'ID of application key' }),
  isActive: Schema.Boolean.annotate({ description: 'If the application key is active' }),
  label: Schema.String.annotate({ description: 'Label for application key' }),
}).annotate({ description: 'Response body for getting all application keys from the account' })

export type Getappkeysfromaccount = Schema.Schema.Type<typeof GetappkeysfromaccountSchema>

export const ProductItemsSchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  categoryName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  consoleUrlMask: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the product' })),
  productResources: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  url: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  urlConfiguration: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  webApiUrlMask: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
}).annotate({ description: 'Object representing products' })

export type ProductItems = Schema.Schema.Type<typeof ProductItemsSchema>

export const RoleItemsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the role' }),
  ),
  isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ description: 'If the role is admin' })),
  logins: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role' })),
  products: Schema.optionalKey(
    Schema.Array(ProductItemsSchema).annotate({ description: 'Array of product objects' }),
  ),
  resources: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
  ),
  roleType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 for custom roles, and 0 otherwise',
    }),
  ),
}).annotate({ description: 'Object representing roles' })

export type RoleItems = Schema.Schema.Type<typeof RoleItemsSchema>

export const PagingSchema = Schema.Struct({
  page: Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page number' }),
  pages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total of pages' }),
  perPage: Schema.Number.check(Schema.isInt()).annotate({ description: 'Items per page' }),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total of items' }),
}).annotate({ description: 'Paging object' })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const ListRolesResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(RoleItemsSchema).annotate({ description: 'Array of role objects' }),
  ),
  paging: Schema.optionalKey(PagingSchema),
}).annotate({ description: 'Response body for listing all roles' })

export type ListRolesResponse = Schema.Schema.Type<typeof ListRolesResponseSchema>

export const UserItemsSchema = Schema.Struct({
  accountNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(0))
      .annotate({ description: 'Array of account names' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of the user' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the user' })),
  isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ description: 'If user is admin' })),
  isBlocked: Schema.optionalKey(Schema.Boolean.annotate({ description: 'If user is blocked' })),
  isReliable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'For internal use only' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the user' })),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(0))
      .annotate({ description: 'Array of roles' }),
  ),
}).annotate({ description: 'Object representing users' })

export type UserItems = Schema.Schema.Type<typeof UserItemsSchema>

export const ListUsersResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(UserItemsSchema).annotate({ description: 'Array of user objects' }),
  ),
  paging: Schema.optionalKey(PagingSchema),
}).annotate({ description: 'Response body for listing all users' })

export type ListUsersResponse = Schema.Schema.Type<typeof ListUsersResponseSchema>

export const StoreItemsSchema = Schema.Struct({
  hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of hosts corresponding to the store',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the store' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the store' })),
}).annotate({ description: 'Object containing summarized information from a store' })

export type StoreItems = Schema.Schema.Type<typeof StoreItemsSchema>

export const UpdateappkeyRequestSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({
    description: 'If the application key should be active or inactive',
  }),
}).annotate({ description: 'Request body for activating/deactivating application keys' })

export type UpdateappkeyRequest = Schema.Schema.Type<typeof UpdateappkeyRequestSchema>

export const VLMErrorSchema = Schema.Struct({
  Detais: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Details of error' }),
  ),
  HttpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Status code of HTTP response' }),
  ),
  Message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  VLMErrorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code for License Manager' }),
  ),
}).annotate({ description: 'Object representing VLMError' })

export type VLMError = Schema.Schema.Type<typeof VLMErrorSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiLicenseManagerSitePvtLoginsListPagedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      numItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      sortType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUsersResponseSchema),
})

export const getApiLicenseManagerSitePvtRolesListPagedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      numItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      sortType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRolesResponseSchema),
})

export const postApiLicenseManagerUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUserRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of user' })),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of user' })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of user' })),
    }),
  ),
})

export const getApiLicenseManagerUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of user' })),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of user' })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of user' })),
    }),
  ),
})

export const getApiLicenseManagerUsersUserIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID of role' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of role' })),
      }),
    ).annotate({ description: 'Array of role objects' }),
  ),
})

export const putApiLicenseManagerUsersUserIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Array containing IDs of the roles',
    }),
  ),
})

export const deleteApiLicenseManagerUsersUserIdRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, roleId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiVlmAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountResponseSchema),
})

export const getApiVlmAccountStoresHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(StoreItemsSchema).annotate({ description: 'Array of store objects' }),
  ),
})

export const getApiVlmAppkeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(GetappkeysfromaccountSchema).annotate({ description: 'Array of AppKeys object' }),
  ),
})

export const postApiVlmAppkeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatenewappkeyRequestSchema),
  response: Schema.toStandardSchemaV1(CreatenewappkeyResponseSchema),
})

export const putApiVlmAppkeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateappkeyRequestSchema),
})
