import { Type, type Static } from 'typebox'

export const AppKeyItemsSchema = Type.Object(
  {
    appKey: Type.Optional(
      Type.String({ description: 'AppKey (Access Key in the license manager UI)' }),
    ),
    appToken: Type.Optional(
      Type.Union([
        Type.String({ description: 'AppToken. For security reasons, should always be null.' }),
        Type.Null(),
      ]),
    ),
    createdIn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation date of the application key' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the application key' })),
    isActive: Type.Optional(Type.Boolean({ description: 'If the application key is active' })),
    isBlocked: Type.Optional(Type.Boolean({ description: 'If the application key is blocked' })),
    label: Type.Optional(Type.String({ description: 'Label of the application key' })),
  },
  { ref: 'AppKeyItems', description: 'Object representing application keys' },
)

export type AppKeyItems = Static<typeof AppKeyItemsSchema>

export const LicenseItemsSchema = Type.Object(
  {
    expiration: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', deprecated: true }), Type.Null()]),
    ),
    id: Type.Optional(Type.Number({ description: 'ID of the category of the license' })),
    isPurchased: Type.Optional(Type.Boolean({ description: 'If the license is purchased' })),
    name: Type.Optional(Type.String({ description: 'Name of the category of the license' })),
    products: Type.Optional(
      Type.Array(
        Type.Object(
          {
            domains: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
            endpoints: Type.Optional(
              Type.Object(
                {
                  consoleUrl: Type.Optional(
                    Type.Union([Type.String({ deprecated: true }), Type.Null()]),
                  ),
                  webApiUrl: Type.Optional(
                    Type.Union([Type.String({ deprecated: true }), Type.Null()]),
                  ),
                },
                { deprecated: true },
              ),
            ),
            id: Type.Optional(Type.Number({ description: 'ID of the product' })),
            name: Type.Optional(Type.String({ description: 'Name of the product' })),
          },
          { description: 'Object representing products of licenses' },
        ),
        { description: 'Array of products' },
      ),
    ),
  },
  { ref: 'LicenseItems', description: 'Object representing licenses' },
)

export type LicenseItems = Static<typeof LicenseItemsSchema>

export const SiteItemsSchema = Type.Object(
  {
    LV: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    aliases: Type.Optional(Type.Array(Type.String(), { deprecated: true })),
    domains: Type.Optional(
      Type.Union([Type.Array(Type.String(), { deprecated: true }), Type.Null()]),
    ),
    hosts: Type.Optional(
      Type.Array(Type.String(), { description: 'Hosts associated to the store' }),
    ),
    id: Type.Optional(Type.Number({ description: 'ID of the store' })),
    logo: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    monetaryUnitId: Type.Optional(Type.Number({ deprecated: true })),
    name: Type.Optional(Type.String({ description: 'Store name' })),
    tradingName: Type.Optional(Type.String({ description: 'Trading name of the store' })),
  },
  { ref: 'SiteItems', description: 'Object containing complete information from a store' },
)

export type SiteItems = Static<typeof SiteItemsSchema>

export const AccountResponseSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ description: 'Account name' })),
    address: Type.Optional(
      Type.Union([Type.String({ description: 'Address of contact' }), Type.Null()]),
    ),
    appKey: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
          token: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
        },
        { description: 'Deprecated. Check appKeys object for all appKeys', deprecated: true },
      ),
    ),
    appKeys: Type.Optional(
      Type.Array(AppKeyItemsSchema, { description: 'Array of application keys' }),
    ),
    city: Type.Optional(Type.Union([Type.String({ description: 'City of contact' }), Type.Null()])),
    cnpj: Type.Optional(
      Type.Union([Type.String({ description: 'CNPJ (Tax ID) of account' }), Type.Null()]),
    ),
    companyName: Type.Optional(Type.String({ description: 'Company name' })),
    complement: Type.Optional(
      Type.Union([Type.String({ description: 'Additional address of contact' }), Type.Null()]),
    ),
    contact: Type.Optional(
      Type.Object({
        email: Type.Optional(Type.String({ description: 'Email of the contact' })),
        name: Type.Optional(Type.String({ description: 'Name of the contact' })),
        phone: Type.Optional(Type.String({ description: 'Phone of the contact' })),
      }),
    ),
    country: Type.Optional(
      Type.Union([Type.String({ description: 'Country of contact' }), Type.Null()]),
    ),
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the account was created' }),
    ),
    defaultUrl: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    district: Type.Optional(
      Type.Union([Type.String({ description: 'Neighborhood of contact' }), Type.Null()]),
    ),
    hasLogo: Type.Optional(Type.Boolean({ description: 'If logo has been setup' })),
    haveParentAccount: Type.Optional(Type.Boolean({ description: 'If it has a parent account' })),
    hosts: Type.Optional(Type.Array(Type.String(), { description: 'Hosts of all stores' })),
    id: Type.Optional(Type.String({ description: 'ID of the account' })),
    inactivationDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date when the account was deactivated',
        }),
        Type.Null(),
      ]),
    ),
    isActive: Type.Optional(Type.Boolean({ description: 'If account is active or not' })),
    isOperating: Type.Optional(Type.Boolean({ description: 'If it is in production' })),
    licenses: Type.Optional(
      Type.Array(LicenseItemsSchema, { description: 'Licenses of the account' }),
    ),
    logo: Type.Optional(
      Type.Union([Type.String({ description: 'Filename of account logo' }), Type.Null()]),
    ),
    lv: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    name: Type.Optional(Type.String({ description: 'Trading name' })),
    number: Type.Optional(
      Type.Union([Type.String({ description: 'Number of the address of contact' }), Type.Null()]),
    ),
    operationDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date when the account went into production',
        }),
        Type.Null(),
      ]),
    ),
    parentAccountId: Type.Optional(
      Type.Union([Type.String({ description: 'The ID of the parent account' }), Type.Null()]),
    ),
    parentAccountName: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the parent account' }), Type.Null()]),
    ),
    postalCode: Type.Optional(
      Type.Union([Type.String({ description: 'Zip Code of contact' }), Type.Null()]),
    ),
    sites: Type.Optional(
      Type.Array(SiteItemsSchema, { description: 'Array of objects representing a store' }),
    ),
    sponsor: Type.Optional(
      Type.Object(
        {
          email: Type.Optional(Type.String({ description: 'Email of the sponsor user' })),
          name: Type.Optional(Type.String({ description: 'Name of the sponsor user' })),
          phone: Type.Optional(Type.String({ description: 'Phone of the sponsor user' })),
        },
        { description: 'Object representing the sponsor user' },
      ),
    ),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'State/Province of contact' }), Type.Null()]),
    ),
    telephone: Type.Optional(Type.String({ description: 'Telephone of contact' })),
    tradingName: Type.Optional(Type.String({ description: 'Trading name' })),
  },
  { ref: 'AccountResponse', description: 'Successful response for `/api/vlm/account`' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    email: Type.String({ description: 'Email of the user' }),
    name: Type.String({ description: 'Name of the user' }),
  },
  { ref: 'CreateUserRequest', description: 'Request body for creating users' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const CreatenewappkeyRequestSchema = Type.Object(
  { label: Type.String({ description: 'Label for application key' }) },
  {
    ref: 'CreatenewappkeyRequest',
    description: 'Request body for creating new application key (/api/vlm/appkeys)',
  },
)

export type CreatenewappkeyRequest = Static<typeof CreatenewappkeyRequestSchema>

export const CreatenewappkeyResponseSchema = Type.Object(
  {
    appKey: Type.String({ description: 'AppKey (Access Key in the license manager UI)' }),
    appToken: Type.String({ description: 'Secret of application key' }),
    createdIn: Type.String({
      format: 'date-time',
      description: 'Date of creation of application key',
    }),
    id: Type.String({ description: 'ID of application key' }),
    isActive: Type.Boolean({ description: 'If the application key is active' }),
    label: Type.String({ description: 'Label for application key' }),
  },
  {
    ref: 'CreatenewappkeyResponse',
    description: 'Response body of sucessful call to /api/vlm/appkeys',
  },
)

export type CreatenewappkeyResponse = Static<typeof CreatenewappkeyResponseSchema>

export const GetappkeysfromaccountSchema = Type.Object(
  {
    appKey: Type.String({ description: 'AppKey (Access Key in the license manager UI)' }),
    createdIn: Type.String({
      format: 'date-time',
      description: 'Date of creation of application key',
    }),
    id: Type.String({ description: 'ID of application key' }),
    isActive: Type.Boolean({ description: 'If the application key is active' }),
    label: Type.String({ description: 'Label for application key' }),
  },
  {
    ref: 'Getappkeysfromaccount',
    description: 'Response body for getting all application keys from the account',
  },
)

export type Getappkeysfromaccount = Static<typeof GetappkeysfromaccountSchema>

export const ProductItemsSchema = Type.Object(
  {
    categoryId: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    categoryName: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    consoleUrlMask: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    name: Type.Optional(Type.String({ description: 'Name of the product' })),
    productResources: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    urlConfiguration: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    webApiUrlMask: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
  },
  { ref: 'ProductItems', description: 'Object representing products' },
)

export type ProductItems = Static<typeof ProductItemsSchema>

export const RoleItemsSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID of the role' })),
    isAdmin: Type.Optional(Type.Boolean({ description: 'If the role is admin' })),
    logins: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    name: Type.Optional(Type.String({ description: 'Name of the role' })),
    products: Type.Optional(
      Type.Array(ProductItemsSchema, { description: 'Array of product objects' }),
    ),
    resources: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    roleType: Type.Optional(
      Type.Integer({ description: 'Returns 1 for custom roles, and 0 otherwise' }),
    ),
  },
  { ref: 'RoleItems', description: 'Object representing roles' },
)

export type RoleItems = Static<typeof RoleItemsSchema>

export const PagingSchema = Type.Object(
  {
    page: Type.Integer({ description: 'Current page number' }),
    pages: Type.Integer({ description: 'Total of pages' }),
    perPage: Type.Integer({ description: 'Items per page' }),
    total: Type.Integer({ description: 'Total of items' }),
  },
  { ref: 'Paging', description: 'Paging object' },
)

export type Paging = Static<typeof PagingSchema>

export const ListRolesResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(RoleItemsSchema, { description: 'Array of role objects' })),
    paging: Type.Optional(PagingSchema),
  },
  { ref: 'ListRolesResponse', description: 'Response body for listing all roles' },
)

export type ListRolesResponse = Static<typeof ListRolesResponseSchema>

export const UserItemsSchema = Type.Object(
  {
    accountNames: Type.Optional(
      Type.Array(Type.String(), { maxItems: 0, description: 'Array of account names' }),
    ),
    email: Type.Optional(Type.String({ description: 'Email of the user' })),
    id: Type.Optional(Type.String({ description: 'ID of the user' })),
    isAdmin: Type.Optional(Type.Boolean({ description: 'If user is admin' })),
    isBlocked: Type.Optional(Type.Boolean({ description: 'If user is blocked' })),
    isReliable: Type.Optional(Type.Boolean({ description: 'For internal use only' })),
    name: Type.Optional(Type.String({ description: 'Name of the user' })),
    roles: Type.Optional(Type.Array(Type.String(), { maxItems: 0, description: 'Array of roles' })),
  },
  { ref: 'UserItems', description: 'Object representing users' },
)

export type UserItems = Static<typeof UserItemsSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(UserItemsSchema, { description: 'Array of user objects' })),
    paging: Type.Optional(PagingSchema),
  },
  { ref: 'ListUsersResponse', description: 'Response body for listing all users' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const StoreItemsSchema = Type.Object(
  {
    hosts: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of hosts corresponding to the store' }),
    ),
    id: Type.Optional(Type.Number({ description: 'ID of the store' })),
    name: Type.Optional(Type.String({ description: 'Name of the store' })),
  },
  { ref: 'StoreItems', description: 'Object containing summarized information from a store' },
)

export type StoreItems = Static<typeof StoreItemsSchema>

export const UpdateappkeyRequestSchema = Type.Object(
  {
    isActive: Type.Boolean({ description: 'If the application key should be active or inactive' }),
  },
  {
    ref: 'UpdateappkeyRequest',
    description: 'Request body for activating/deactivating application keys',
  },
)

export type UpdateappkeyRequest = Static<typeof UpdateappkeyRequestSchema>

export const VLMErrorSchema = Type.Object(
  {
    Detais: Type.Optional(
      Type.Union([Type.String({ description: 'Details of error' }), Type.Null()]),
    ),
    HttpStatusCode: Type.Optional(Type.Integer({ description: 'Status code of HTTP response' })),
    Message: Type.Optional(Type.String({ description: 'Error message' })),
    VLMErrorCode: Type.Optional(Type.Integer({ description: 'Error code for License Manager' })),
  },
  { ref: 'VLMError', description: 'Object representing VLMError' },
)

export type VLMError = Static<typeof VLMErrorSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
