import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppKeyItemsSchema = z
  .object({
    appKey: z
      .string()
      .meta({ description: 'AppKey (Access Key in the license manager UI)' })
      .exactOptional(),
    appToken: z
      .string()
      .nullable()
      .meta({ description: 'AppToken. For security reasons, should always be null.' })
      .exactOptional(),
    createdIn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation date of the application key' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the application key' }).exactOptional(),
    isActive: z.boolean().meta({ description: 'If the application key is active' }).exactOptional(),
    isBlocked: z
      .boolean()
      .meta({ description: 'If the application key is blocked' })
      .exactOptional(),
    label: z.string().meta({ description: 'Label of the application key' }).exactOptional(),
  })
  .meta({ description: 'Object representing application keys' })

export type AppKeyItems = z.infer<typeof AppKeyItemsSchema>

export const LicenseItemsSchema = z
  .object({
    expiration: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ deprecated: true })
      .exactOptional(),
    id: z.number().meta({ description: 'ID of the category of the license' }).exactOptional(),
    isPurchased: z.boolean().meta({ description: 'If the license is purchased' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the category of the license' }).exactOptional(),
    products: z
      .array(
        z
          .object({
            domains: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
            endpoints: z
              .object({
                consoleUrl: z.string().nullable().meta({ deprecated: true }).exactOptional(),
                webApiUrl: z.string().nullable().meta({ deprecated: true }).exactOptional(),
              })
              .meta({ deprecated: true })
              .exactOptional(),
            id: z.number().meta({ description: 'ID of the product' }).exactOptional(),
            name: z.string().meta({ description: 'Name of the product' }).exactOptional(),
          })
          .meta({ description: 'Object representing products of licenses' }),
      )
      .meta({ description: 'Array of products' })
      .exactOptional(),
  })
  .meta({ description: 'Object representing licenses' })

export type LicenseItems = z.infer<typeof LicenseItemsSchema>

export const SiteItemsSchema = z
  .object({
    LV: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    aliases: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
    domains: z.array(z.string()).nullable().meta({ deprecated: true }).exactOptional(),
    hosts: z
      .array(z.string())
      .meta({ description: 'Hosts associated to the store' })
      .exactOptional(),
    id: z.number().meta({ description: 'ID of the store' }).exactOptional(),
    logo: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    monetaryUnitId: z.number().meta({ deprecated: true }).exactOptional(),
    name: z.string().meta({ description: 'Store name' }).exactOptional(),
    tradingName: z.string().meta({ description: 'Trading name of the store' }).exactOptional(),
  })
  .meta({ description: 'Object containing complete information from a store' })

export type SiteItems = z.infer<typeof SiteItemsSchema>

export const AccountResponseSchema = z
  .object({
    accountName: z.string().meta({ description: 'Account name' }).exactOptional(),
    address: z.string().nullable().meta({ description: 'Address of contact' }).exactOptional(),
    appKey: z
      .object({
        name: z.string().nullable().meta({ deprecated: true }).exactOptional(),
        token: z.string().nullable().meta({ deprecated: true }).exactOptional(),
      })
      .meta({ description: 'Deprecated. Check appKeys object for all appKeys', deprecated: true })
      .exactOptional(),
    appKeys: z
      .array(AppKeyItemsSchema)
      .meta({ description: 'Array of application keys' })
      .exactOptional(),
    city: z.string().nullable().meta({ description: 'City of contact' }).exactOptional(),
    cnpj: z.string().nullable().meta({ description: 'CNPJ (Tax ID) of account' }).exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    complement: z
      .string()
      .nullable()
      .meta({ description: 'Additional address of contact' })
      .exactOptional(),
    contact: z
      .object({
        email: z.string().meta({ description: 'Email of the contact' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the contact' }).exactOptional(),
        phone: z.string().meta({ description: 'Phone of the contact' }).exactOptional(),
      })
      .exactOptional(),
    country: z.string().nullable().meta({ description: 'Country of contact' }).exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the account was created' })
      .exactOptional(),
    defaultUrl: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    district: z
      .string()
      .nullable()
      .meta({ description: 'Neighborhood of contact' })
      .exactOptional(),
    hasLogo: z.boolean().meta({ description: 'If logo has been setup' }).exactOptional(),
    haveParentAccount: z
      .boolean()
      .meta({ description: 'If it has a parent account' })
      .exactOptional(),
    hosts: z.array(z.string()).meta({ description: 'Hosts of all stores' }).exactOptional(),
    id: z.string().meta({ description: 'ID of the account' }).exactOptional(),
    inactivationDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date when the account was deactivated' })
      .exactOptional(),
    isActive: z.boolean().meta({ description: 'If account is active or not' }).exactOptional(),
    isOperating: z.boolean().meta({ description: 'If it is in production' }).exactOptional(),
    licenses: z
      .array(LicenseItemsSchema)
      .meta({ description: 'Licenses of the account' })
      .exactOptional(),
    logo: z.string().nullable().meta({ description: 'Filename of account logo' }).exactOptional(),
    lv: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    name: z.string().meta({ description: 'Trading name' }).exactOptional(),
    number: z
      .string()
      .nullable()
      .meta({ description: 'Number of the address of contact' })
      .exactOptional(),
    operationDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date when the account went into production' })
      .exactOptional(),
    parentAccountId: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the parent account' })
      .exactOptional(),
    parentAccountName: z
      .string()
      .nullable()
      .meta({ description: 'The name of the parent account' })
      .exactOptional(),
    postalCode: z.string().nullable().meta({ description: 'Zip Code of contact' }).exactOptional(),
    sites: z
      .array(SiteItemsSchema)
      .meta({ description: 'Array of objects representing a store' })
      .exactOptional(),
    sponsor: z
      .object({
        email: z.string().meta({ description: 'Email of the sponsor user' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the sponsor user' }).exactOptional(),
        phone: z.string().meta({ description: 'Phone of the sponsor user' }).exactOptional(),
      })
      .meta({ description: 'Object representing the sponsor user' })
      .exactOptional(),
    state: z.string().nullable().meta({ description: 'State/Province of contact' }).exactOptional(),
    telephone: z.string().meta({ description: 'Telephone of contact' }).exactOptional(),
    tradingName: z.string().meta({ description: 'Trading name' }).exactOptional(),
  })
  .meta({ description: 'Successful response for `/api/vlm/account`' })

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const CreateUserRequestSchema = z
  .object({
    email: z.string().meta({ description: 'Email of the user' }),
    name: z.string().meta({ description: 'Name of the user' }),
  })
  .meta({ description: 'Request body for creating users' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const CreatenewappkeyRequestSchema = z
  .object({ label: z.string().meta({ description: 'Label for application key' }) })
  .meta({ description: 'Request body for creating new application key (/api/vlm/appkeys)' })

export type CreatenewappkeyRequest = z.infer<typeof CreatenewappkeyRequestSchema>

export const CreatenewappkeyResponseSchema = z
  .object({
    appKey: z.string().meta({ description: 'AppKey (Access Key in the license manager UI)' }),
    appToken: z.string().meta({ description: 'Secret of application key' }),
    createdIn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of creation of application key' }),
    id: z.string().meta({ description: 'ID of application key' }),
    isActive: z.boolean().meta({ description: 'If the application key is active' }),
    label: z.string().meta({ description: 'Label for application key' }),
  })
  .meta({ description: 'Response body of sucessful call to /api/vlm/appkeys' })

export type CreatenewappkeyResponse = z.infer<typeof CreatenewappkeyResponseSchema>

export const GetappkeysfromaccountSchema = z
  .object({
    appKey: z.string().meta({ description: 'AppKey (Access Key in the license manager UI)' }),
    createdIn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of creation of application key' }),
    id: z.string().meta({ description: 'ID of application key' }),
    isActive: z.boolean().meta({ description: 'If the application key is active' }),
    label: z.string().meta({ description: 'Label for application key' }),
  })
  .meta({ description: 'Response body for getting all application keys from the account' })

export type Getappkeysfromaccount = z.infer<typeof GetappkeysfromaccountSchema>

export const ProductItemsSchema = z
  .object({
    categoryId: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    categoryName: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    consoleUrlMask: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    id: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    name: z.string().meta({ description: 'Name of the product' }).exactOptional(),
    productResources: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    url: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    urlConfiguration: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    webApiUrlMask: z.string().nullable().meta({ deprecated: true }).exactOptional(),
  })
  .meta({ description: 'Object representing products' })

export type ProductItems = z.infer<typeof ProductItemsSchema>

export const RoleItemsSchema = z
  .object({
    id: z.int().meta({ description: 'ID of the role' }).exactOptional(),
    isAdmin: z.boolean().meta({ description: 'If the role is admin' }).exactOptional(),
    logins: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    name: z.string().meta({ description: 'Name of the role' }).exactOptional(),
    products: z
      .array(ProductItemsSchema)
      .meta({ description: 'Array of product objects' })
      .exactOptional(),
    resources: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    roleType: z
      .int()
      .meta({ description: 'Returns 1 for custom roles, and 0 otherwise' })
      .exactOptional(),
  })
  .meta({ description: 'Object representing roles' })

export type RoleItems = z.infer<typeof RoleItemsSchema>

export const PagingSchema = z
  .object({
    page: z.int().meta({ description: 'Current page number' }),
    pages: z.int().meta({ description: 'Total of pages' }),
    perPage: z.int().meta({ description: 'Items per page' }),
    total: z.int().meta({ description: 'Total of items' }),
  })
  .meta({ description: 'Paging object' })

export type Paging = z.infer<typeof PagingSchema>

export const ListRolesResponseSchema = z
  .object({
    items: z.array(RoleItemsSchema).meta({ description: 'Array of role objects' }).exactOptional(),
    paging: PagingSchema.exactOptional(),
  })
  .meta({ description: 'Response body for listing all roles' })

export type ListRolesResponse = z.infer<typeof ListRolesResponseSchema>

export const UserItemsSchema = z
  .object({
    accountNames: z
      .array(z.string())
      .max(0)
      .meta({ description: 'Array of account names' })
      .exactOptional(),
    email: z.string().meta({ description: 'Email of the user' }).exactOptional(),
    id: z.string().meta({ description: 'ID of the user' }).exactOptional(),
    isAdmin: z.boolean().meta({ description: 'If user is admin' }).exactOptional(),
    isBlocked: z.boolean().meta({ description: 'If user is blocked' }).exactOptional(),
    isReliable: z.boolean().meta({ description: 'For internal use only' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the user' }).exactOptional(),
    roles: z.array(z.string()).max(0).meta({ description: 'Array of roles' }).exactOptional(),
  })
  .meta({ description: 'Object representing users' })

export type UserItems = z.infer<typeof UserItemsSchema>

export const ListUsersResponseSchema = z
  .object({
    items: z.array(UserItemsSchema).meta({ description: 'Array of user objects' }).exactOptional(),
    paging: PagingSchema.exactOptional(),
  })
  .meta({ description: 'Response body for listing all users' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const StoreItemsSchema = z
  .object({
    hosts: z
      .array(z.string())
      .meta({ description: 'Array of hosts corresponding to the store' })
      .exactOptional(),
    id: z.number().meta({ description: 'ID of the store' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the store' }).exactOptional(),
  })
  .meta({ description: 'Object containing summarized information from a store' })

export type StoreItems = z.infer<typeof StoreItemsSchema>

export const UpdateappkeyRequestSchema = z
  .object({
    isActive: z
      .boolean()
      .meta({ description: 'If the application key should be active or inactive' }),
  })
  .meta({ description: 'Request body for activating/deactivating application keys' })

export type UpdateappkeyRequest = z.infer<typeof UpdateappkeyRequestSchema>

export const VLMErrorSchema = z
  .object({
    Detais: z.string().nullable().meta({ description: 'Details of error' }).exactOptional(),
    HttpStatusCode: z.int().meta({ description: 'Status code of HTTP response' }).exactOptional(),
    Message: z.string().meta({ description: 'Error message' }).exactOptional(),
    VLMErrorCode: z.int().meta({ description: 'Error code for License Manager' }).exactOptional(),
  })
  .meta({ description: 'Object representing VLMError' })

export type VLMError = z.infer<typeof VLMErrorSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiLicenseManagerSitePvtLoginsListPagedHandler = defineHandler({
  query: z.object({
    numItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    sortType: z.string().default('ASC').exactOptional(),
  }),
  header: z.object({ 'content-type': z.string().default('application/json') }),
  response: ListUsersResponseSchema,
})

export const getApiLicenseManagerSitePvtRolesListPagedHandler = defineHandler({
  query: z.object({
    numItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('id').exactOptional(),
    sortType: z.string().default('ASC').exactOptional(),
  }),
  header: z.object({ 'content-type': z.string().default('application/json') }),
  response: ListRolesResponseSchema,
})

export const postApiLicenseManagerUsersHandler = defineHandler({
  json: CreateUserRequestSchema,
  response: z.object({
    email: z.string().meta({ description: 'Email of user' }).exactOptional(),
    id: z.string().meta({ description: 'ID of user' }).exactOptional(),
    name: z.string().meta({ description: 'Name of user' }).exactOptional(),
  }),
})

export const getApiLicenseManagerUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
  response: z.object({
    email: z.string().meta({ description: 'Email of user' }).exactOptional(),
    id: z.string().meta({ description: 'ID of user' }).exactOptional(),
    name: z.string().meta({ description: 'Name of user' }).exactOptional(),
  }),
})

export const getApiLicenseManagerUsersUserIdRolesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
  response: z
    .array(
      z.object({
        id: z.int32().meta({ description: 'ID of role' }).exactOptional(),
        name: z.string().meta({ description: 'Name of role' }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of role objects' }),
})

export const putApiLicenseManagerUsersUserIdRolesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.array(z.int32()).meta({ description: 'Array containing IDs of the roles' }),
})

export const deleteApiLicenseManagerUsersUserIdRolesRoleIdHandler = defineHandler({
  param: z.object({ userId: z.string(), roleId: z.string() }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const getApiVlmAccountHandler = defineHandler({ response: AccountResponseSchema })

export const getApiVlmAccountStoresHandler = defineHandler({
  response: z.array(StoreItemsSchema).meta({ description: 'Array of store objects' }),
})

export const getApiVlmAppkeysHandler = defineHandler({
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
  response: z.array(GetappkeysfromaccountSchema).meta({ description: 'Array of AppKeys object' }),
})

export const postApiVlmAppkeysHandler = defineHandler({
  json: CreatenewappkeyRequestSchema,
  response: CreatenewappkeyResponseSchema,
})

export const putApiVlmAppkeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateappkeyRequestSchema,
})
