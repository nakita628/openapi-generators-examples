import { t } from 'elysia'

export const AppKeyItemsSchema = t.Object(
  {
    appKey: t.Optional(t.String({ description: 'AppKey (Access Key in the license manager UI)' })),
    appToken: t.Optional(
      t.Union([
        t.String({ description: 'AppToken. For security reasons, should always be null.' }),
        t.Null(),
      ]),
    ),
    createdIn: t.Optional(t.Date({ description: 'Creation date of the application key' })),
    id: t.Optional(t.String({ description: 'ID of the application key' })),
    isActive: t.Optional(t.Boolean({ description: 'If the application key is active' })),
    isBlocked: t.Optional(t.Boolean({ description: 'If the application key is blocked' })),
    label: t.Optional(t.String({ description: 'Label of the application key' })),
  },
  { description: 'Object representing application keys' },
)

export const LicenseItemsSchema = t.Object(
  {
    expiration: t.Optional(t.Union([t.Date({ deprecated: true }), t.Null()])),
    id: t.Optional(t.Number({ description: 'ID of the category of the license' })),
    isPurchased: t.Optional(t.Boolean({ description: 'If the license is purchased' })),
    name: t.Optional(t.String({ description: 'Name of the category of the license' })),
    products: t.Optional(
      t.Array(
        t.Object(
          {
            domains: t.Optional(t.Array(t.String(), { deprecated: true })),
            endpoints: t.Optional(
              t.Object(
                {
                  consoleUrl: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
                  webApiUrl: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
                },
                { deprecated: true },
              ),
            ),
            id: t.Optional(t.Number({ description: 'ID of the product' })),
            name: t.Optional(t.String({ description: 'Name of the product' })),
          },
          { description: 'Object representing products of licenses' },
        ),
        { description: 'Array of products' },
      ),
    ),
  },
  { description: 'Object representing licenses' },
)

export const SiteItemsSchema = t.Object(
  {
    LV: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    aliases: t.Optional(t.Array(t.String(), { deprecated: true })),
    domains: t.Optional(t.Union([t.Array(t.String(), { deprecated: true }), t.Null()])),
    hosts: t.Optional(t.Array(t.String(), { description: 'Hosts associated to the store' })),
    id: t.Optional(t.Number({ description: 'ID of the store' })),
    logo: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    monetaryUnitId: t.Optional(t.Number({ deprecated: true })),
    name: t.Optional(t.String({ description: 'Store name' })),
    tradingName: t.Optional(t.String({ description: 'Trading name of the store' })),
  },
  { description: 'Object containing complete information from a store' },
)

export const AccountResponseSchema = t.Object(
  {
    accountName: t.Optional(t.String({ description: 'Account name' })),
    address: t.Optional(t.Union([t.String({ description: 'Address of contact' }), t.Null()])),
    appKey: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
          token: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
        },
        { description: 'Deprecated. Check appKeys object for all appKeys', deprecated: true },
      ),
    ),
    appKeys: t.Optional(t.Array(AppKeyItemsSchema, { description: 'Array of application keys' })),
    city: t.Optional(t.Union([t.String({ description: 'City of contact' }), t.Null()])),
    cnpj: t.Optional(t.Union([t.String({ description: 'CNPJ (Tax ID) of account' }), t.Null()])),
    companyName: t.Optional(t.String({ description: 'Company name' })),
    complement: t.Optional(
      t.Union([t.String({ description: 'Additional address of contact' }), t.Null()]),
    ),
    contact: t.Optional(
      t.Object({
        email: t.Optional(t.String({ description: 'Email of the contact' })),
        name: t.Optional(t.String({ description: 'Name of the contact' })),
        phone: t.Optional(t.String({ description: 'Phone of the contact' })),
      }),
    ),
    country: t.Optional(t.Union([t.String({ description: 'Country of contact' }), t.Null()])),
    creationDate: t.Optional(t.Date({ description: 'The date when the account was created' })),
    defaultUrl: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    district: t.Optional(t.Union([t.String({ description: 'Neighborhood of contact' }), t.Null()])),
    hasLogo: t.Optional(t.Boolean({ description: 'If logo has been setup' })),
    haveParentAccount: t.Optional(t.Boolean({ description: 'If it has a parent account' })),
    hosts: t.Optional(t.Array(t.String(), { description: 'Hosts of all stores' })),
    id: t.Optional(t.String({ description: 'ID of the account' })),
    inactivationDate: t.Optional(
      t.Union([t.Date({ description: 'The date when the account was deactivated' }), t.Null()]),
    ),
    isActive: t.Optional(t.Boolean({ description: 'If account is active or not' })),
    isOperating: t.Optional(t.Boolean({ description: 'If it is in production' })),
    licenses: t.Optional(t.Array(LicenseItemsSchema, { description: 'Licenses of the account' })),
    logo: t.Optional(t.Union([t.String({ description: 'Filename of account logo' }), t.Null()])),
    lv: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    name: t.Optional(t.String({ description: 'Trading name' })),
    number: t.Optional(
      t.Union([t.String({ description: 'Number of the address of contact' }), t.Null()]),
    ),
    operationDate: t.Optional(
      t.Union([
        t.Date({ description: 'The date when the account went into production' }),
        t.Null(),
      ]),
    ),
    parentAccountId: t.Optional(
      t.Union([t.String({ description: 'The ID of the parent account' }), t.Null()]),
    ),
    parentAccountName: t.Optional(
      t.Union([t.String({ description: 'The name of the parent account' }), t.Null()]),
    ),
    postalCode: t.Optional(t.Union([t.String({ description: 'Zip Code of contact' }), t.Null()])),
    sites: t.Optional(
      t.Array(SiteItemsSchema, { description: 'Array of objects representing a store' }),
    ),
    sponsor: t.Optional(
      t.Object(
        {
          email: t.Optional(t.String({ description: 'Email of the sponsor user' })),
          name: t.Optional(t.String({ description: 'Name of the sponsor user' })),
          phone: t.Optional(t.String({ description: 'Phone of the sponsor user' })),
        },
        { description: 'Object representing the sponsor user' },
      ),
    ),
    state: t.Optional(t.Union([t.String({ description: 'State/Province of contact' }), t.Null()])),
    telephone: t.Optional(t.String({ description: 'Telephone of contact' })),
    tradingName: t.Optional(t.String({ description: 'Trading name' })),
  },
  { description: 'Successful response for `/api/vlm/account`' },
)

export const CreateUserRequestSchema = t.Object(
  {
    email: t.String({ description: 'Email of the user' }),
    name: t.String({ description: 'Name of the user' }),
  },
  { description: 'Request body for creating users' },
)

export const CreatenewappkeyRequestSchema = t.Object(
  { label: t.String({ description: 'Label for application key' }) },
  { description: 'Request body for creating new application key (/api/vlm/appkeys)' },
)

export const CreatenewappkeyResponseSchema = t.Object(
  {
    appKey: t.String({ description: 'AppKey (Access Key in the license manager UI)' }),
    appToken: t.String({ description: 'Secret of application key' }),
    createdIn: t.Date({ description: 'Date of creation of application key' }),
    id: t.String({ description: 'ID of application key' }),
    isActive: t.Boolean({ description: 'If the application key is active' }),
    label: t.String({ description: 'Label for application key' }),
  },
  { description: 'Response body of sucessful call to /api/vlm/appkeys' },
)

export const GetappkeysfromaccountSchema = t.Object(
  {
    appKey: t.String({ description: 'AppKey (Access Key in the license manager UI)' }),
    createdIn: t.Date({ description: 'Date of creation of application key' }),
    id: t.String({ description: 'ID of application key' }),
    isActive: t.Boolean({ description: 'If the application key is active' }),
    label: t.String({ description: 'Label for application key' }),
  },
  { description: 'Response body for getting all application keys from the account' },
)

export const ProductItemsSchema = t.Object(
  {
    categoryId: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    categoryName: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    consoleUrlMask: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    description: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    id: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    name: t.Optional(t.String({ description: 'Name of the product' })),
    productResources: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    url: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    urlConfiguration: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    webApiUrlMask: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
  },
  { description: 'Object representing products' },
)

export const RoleItemsSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the role' })),
    isAdmin: t.Optional(t.Boolean({ description: 'If the role is admin' })),
    logins: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    name: t.Optional(t.String({ description: 'Name of the role' })),
    products: t.Optional(t.Array(ProductItemsSchema, { description: 'Array of product objects' })),
    resources: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    roleType: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 for custom roles, and 0 otherwise',
      }),
    ),
  },
  { description: 'Object representing roles' },
)

export const PagingSchema = t.Object(
  {
    page: t.Integer({ maximum: 9007199254740991, description: 'Current page number' }),
    pages: t.Integer({ maximum: 9007199254740991, description: 'Total of pages' }),
    perPage: t.Integer({ maximum: 9007199254740991, description: 'Items per page' }),
    total: t.Integer({ maximum: 9007199254740991, description: 'Total of items' }),
  },
  { description: 'Paging object' },
)

export const ListRolesResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(RoleItemsSchema, { description: 'Array of role objects' })),
    paging: t.Optional(PagingSchema),
  },
  { description: 'Response body for listing all roles' },
)

export const UserItemsSchema = t.Object(
  {
    accountNames: t.Optional(
      t.Array(t.String(), { maxItems: 0, description: 'Array of account names' }),
    ),
    email: t.Optional(t.String({ description: 'Email of the user' })),
    id: t.Optional(t.String({ description: 'ID of the user' })),
    isAdmin: t.Optional(t.Boolean({ description: 'If user is admin' })),
    isBlocked: t.Optional(t.Boolean({ description: 'If user is blocked' })),
    isReliable: t.Optional(t.Boolean({ description: 'For internal use only' })),
    name: t.Optional(t.String({ description: 'Name of the user' })),
    roles: t.Optional(t.Array(t.String(), { maxItems: 0, description: 'Array of roles' })),
  },
  { description: 'Object representing users' },
)

export const ListUsersResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(UserItemsSchema, { description: 'Array of user objects' })),
    paging: t.Optional(PagingSchema),
  },
  { description: 'Response body for listing all users' },
)

export const StoreItemsSchema = t.Object(
  {
    hosts: t.Optional(
      t.Array(t.String(), { description: 'Array of hosts corresponding to the store' }),
    ),
    id: t.Optional(t.Number({ description: 'ID of the store' })),
    name: t.Optional(t.String({ description: 'Name of the store' })),
  },
  { description: 'Object containing summarized information from a store' },
)

export const UpdateappkeyRequestSchema = t.Object(
  { isActive: t.Boolean({ description: 'If the application key should be active or inactive' }) },
  { description: 'Request body for activating/deactivating application keys' },
)

export const VLMErrorSchema = t.Object(
  {
    Detais: t.Optional(t.Union([t.String({ description: 'Details of error' }), t.Null()])),
    HttpStatusCode: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Status code of HTTP response' }),
    ),
    Message: t.Optional(t.String({ description: 'Error message' })),
    VLMErrorCode: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Error code for License Manager' }),
    ),
  },
  { description: 'Object representing VLMError' },
)
