import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AppKeyItemsSchema = type({
  'appKey?': type('string').describe('AppKey (Access Key in the license manager UI)'),
  'appToken?': type('string | null').describe(
    'AppToken. For security reasons, should always be null.',
  ),
  'createdIn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the application key'),
  'id?': type('string').describe('ID of the application key'),
  'isActive?': type('boolean').describe('If the application key is active'),
  'isBlocked?': type('boolean').describe('If the application key is blocked'),
  'label?': type('string').describe('Label of the application key'),
})
  .describe('Object representing application keys')
  .configure({ ref: 'AppKeyItems' })

export type AppKeyItems = typeof AppKeyItemsSchema.infer

export const LicenseItemsSchema = type({
  'expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': type('number').describe('ID of the category of the license'),
  'isPurchased?': type('boolean').describe('If the license is purchased'),
  'name?': type('string').describe('Name of the category of the license'),
  'products?': type(
    type({
      'domains?': 'string[]',
      'endpoints?': type({ 'consoleUrl?': 'string | null', 'webApiUrl?': 'string | null' }),
      'id?': type('number').describe('ID of the product'),
      'name?': type('string').describe('Name of the product'),
    }).describe('Object representing products of licenses'),
  )
    .array()
    .describe('Array of products'),
})
  .describe('Object representing licenses')
  .configure({ ref: 'LicenseItems' })

export type LicenseItems = typeof LicenseItemsSchema.infer

export const SiteItemsSchema = type({
  'LV?': 'string | null',
  'aliases?': 'string[]',
  'domains?': 'string[] | null',
  'hosts?': type('string[]').describe('Hosts associated to the store'),
  'id?': type('number').describe('ID of the store'),
  'logo?': 'string | null',
  'monetaryUnitId?': 'number',
  'name?': type('string').describe('Store name'),
  'tradingName?': type('string').describe('Trading name of the store'),
})
  .describe('Object containing complete information from a store')
  .configure({ ref: 'SiteItems' })

export type SiteItems = typeof SiteItemsSchema.infer

export const AccountResponseSchema = type({
  'accountName?': type('string').describe('Account name'),
  'address?': type('string | null').describe('Address of contact'),
  'appKey?': type({ 'name?': 'string | null', 'token?': 'string | null' }).describe(
    'Deprecated. Check appKeys object for all appKeys',
  ),
  'appKeys?': type(AppKeyItemsSchema).array().describe('Array of application keys'),
  'city?': type('string | null').describe('City of contact'),
  'cnpj?': type('string | null').describe('CNPJ (Tax ID) of account'),
  'companyName?': type('string').describe('Company name'),
  'complement?': type('string | null').describe('Additional address of contact'),
  'contact?': type({
    'email?': type('string').describe('Email of the contact'),
    'name?': type('string').describe('Name of the contact'),
    'phone?': type('string').describe('Phone of the contact'),
  }),
  'country?': type('string | null').describe('Country of contact'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the account was created'),
  'defaultUrl?': 'string | null',
  'district?': type('string | null').describe('Neighborhood of contact'),
  'hasLogo?': type('boolean').describe('If logo has been setup'),
  'haveParentAccount?': type('boolean').describe('If it has a parent account'),
  'hosts?': type('string[]').describe('Hosts of all stores'),
  'id?': type('string').describe('ID of the account'),
  'inactivationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when the account was deactivated'),
  'isActive?': type('boolean').describe('If account is active or not'),
  'isOperating?': type('boolean').describe('If it is in production'),
  'licenses?': type(LicenseItemsSchema).array().describe('Licenses of the account'),
  'logo?': type('string | null').describe('Filename of account logo'),
  'lv?': 'string | null',
  'name?': type('string').describe('Trading name'),
  'number?': type('string | null').describe('Number of the address of contact'),
  'operationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when the account went into production'),
  'parentAccountId?': type('string | null').describe('The ID of the parent account'),
  'parentAccountName?': type('string | null').describe('The name of the parent account'),
  'postalCode?': type('string | null').describe('Zip Code of contact'),
  'sites?': type(SiteItemsSchema).array().describe('Array of objects representing a store'),
  'sponsor?': type({
    'email?': type('string').describe('Email of the sponsor user'),
    'name?': type('string').describe('Name of the sponsor user'),
    'phone?': type('string').describe('Phone of the sponsor user'),
  }).describe('Object representing the sponsor user'),
  'state?': type('string | null').describe('State/Province of contact'),
  'telephone?': type('string').describe('Telephone of contact'),
  'tradingName?': type('string').describe('Trading name'),
})
  .describe('Successful response for `/api/vlm/account`')
  .configure({ ref: 'AccountResponse' })

export type AccountResponse = typeof AccountResponseSchema.infer

export const CreateUserRequestSchema = type({
  email: type('string').describe('Email of the user'),
  name: type('string').describe('Name of the user'),
})
  .describe('Request body for creating users')
  .configure({ ref: 'CreateUserRequest' })

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const CreatenewappkeyRequestSchema = type({
  label: type('string').describe('Label for application key'),
})
  .describe('Request body for creating new application key (/api/vlm/appkeys)')
  .configure({ ref: 'CreatenewappkeyRequest' })

export type CreatenewappkeyRequest = typeof CreatenewappkeyRequestSchema.infer

export const CreatenewappkeyResponseSchema = type({
  appKey: type('string').describe('AppKey (Access Key in the license manager UI)'),
  appToken: type('string').describe('Secret of application key'),
  createdIn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of creation of application key'),
  id: type('string').describe('ID of application key'),
  isActive: type('boolean').describe('If the application key is active'),
  label: type('string').describe('Label for application key'),
})
  .describe('Response body of sucessful call to /api/vlm/appkeys')
  .configure({ ref: 'CreatenewappkeyResponse' })

export type CreatenewappkeyResponse = typeof CreatenewappkeyResponseSchema.infer

export const GetappkeysfromaccountSchema = type({
  appKey: type('string').describe('AppKey (Access Key in the license manager UI)'),
  createdIn: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of creation of application key'),
  id: type('string').describe('ID of application key'),
  isActive: type('boolean').describe('If the application key is active'),
  label: type('string').describe('Label for application key'),
})
  .describe('Response body for getting all application keys from the account')
  .configure({ ref: 'Getappkeysfromaccount' })

export type Getappkeysfromaccount = typeof GetappkeysfromaccountSchema.infer

export const ProductItemsSchema = type({
  'categoryId?': 'string | null',
  'categoryName?': 'string | null',
  'consoleUrlMask?': 'string | null',
  'description?': 'string | null',
  'id?': 'string | null',
  'name?': type('string').describe('Name of the product'),
  'productResources?': 'string | null',
  'url?': 'string | null',
  'urlConfiguration?': 'string | null',
  'webApiUrlMask?': 'string | null',
})
  .describe('Object representing products')
  .configure({ ref: 'ProductItems' })

export type ProductItems = typeof ProductItemsSchema.infer

export const RoleItemsSchema = type({
  'id?': type('number.integer').describe('ID of the role'),
  'isAdmin?': type('boolean').describe('If the role is admin'),
  'logins?': 'string | null',
  'name?': type('string').describe('Name of the role'),
  'products?': type(ProductItemsSchema).array().describe('Array of product objects'),
  'resources?': 'string | null',
  'roleType?': type('number.integer').describe('Returns 1 for custom roles, and 0 otherwise'),
})
  .describe('Object representing roles')
  .configure({ ref: 'RoleItems' })

export type RoleItems = typeof RoleItemsSchema.infer

export const PagingSchema = type({
  page: type('number.integer').describe('Current page number'),
  pages: type('number.integer').describe('Total of pages'),
  perPage: type('number.integer').describe('Items per page'),
  total: type('number.integer').describe('Total of items'),
})
  .describe('Paging object')
  .configure({ ref: 'Paging' })

export type Paging = typeof PagingSchema.infer

export const ListRolesResponseSchema = type({
  'items?': type(RoleItemsSchema).array().describe('Array of role objects'),
  'paging?': PagingSchema,
})
  .describe('Response body for listing all roles')
  .configure({ ref: 'ListRolesResponse' })

export type ListRolesResponse = typeof ListRolesResponseSchema.infer

export const UserItemsSchema = type({
  'accountNames?': type('string[]').and(type('unknown[] <= 0')).describe('Array of account names'),
  'email?': type('string').describe('Email of the user'),
  'id?': type('string').describe('ID of the user'),
  'isAdmin?': type('boolean').describe('If user is admin'),
  'isBlocked?': type('boolean').describe('If user is blocked'),
  'isReliable?': type('boolean').describe('For internal use only'),
  'name?': type('string').describe('Name of the user'),
  'roles?': type('string[]').and(type('unknown[] <= 0')).describe('Array of roles'),
})
  .describe('Object representing users')
  .configure({ ref: 'UserItems' })

export type UserItems = typeof UserItemsSchema.infer

export const ListUsersResponseSchema = type({
  'items?': type(UserItemsSchema).array().describe('Array of user objects'),
  'paging?': PagingSchema,
})
  .describe('Response body for listing all users')
  .configure({ ref: 'ListUsersResponse' })

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const StoreItemsSchema = type({
  'hosts?': type('string[]').describe('Array of hosts corresponding to the store'),
  'id?': type('number').describe('ID of the store'),
  'name?': type('string').describe('Name of the store'),
})
  .describe('Object containing summarized information from a store')
  .configure({ ref: 'StoreItems' })

export type StoreItems = typeof StoreItemsSchema.infer

export const UpdateappkeyRequestSchema = type({
  isActive: type('boolean').describe('If the application key should be active or inactive'),
})
  .describe('Request body for activating/deactivating application keys')
  .configure({ ref: 'UpdateappkeyRequest' })

export type UpdateappkeyRequest = typeof UpdateappkeyRequestSchema.infer

export const VLMErrorSchema = type({
  'Detais?': type('string | null').describe('Details of error'),
  'HttpStatusCode?': type('number.integer').describe('Status code of HTTP response'),
  'Message?': type('string').describe('Error message'),
  'VLMErrorCode?': type('number.integer').describe('Error code for License Manager'),
})
  .describe('Object representing VLMError')
  .configure({ ref: 'VLMError' })

export type VLMError = typeof VLMErrorSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
