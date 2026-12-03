import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppKeyItemsSchema = v.pipe(
  v.partial(
    v.object({
      appKey: v.pipe(v.string(), v.description('AppKey (Access Key in the license manager UI)')),
      appToken: v.pipe(
        v.nullable(v.string()),
        v.description('AppToken. For security reasons, should always be null.'),
      ),
      createdIn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date of the application key'),
      ),
      id: v.pipe(v.string(), v.description('ID of the application key')),
      isActive: v.pipe(v.boolean(), v.description('If the application key is active')),
      isBlocked: v.pipe(v.boolean(), v.description('If the application key is blocked')),
      label: v.pipe(v.string(), v.description('Label of the application key')),
    }),
  ),
  v.description('Object representing application keys'),
)

export type AppKeyItems = v.InferOutput<typeof AppKeyItemsSchema>

export const LicenseItemsSchema = v.pipe(
  v.partial(
    v.object({
      expiration: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ deprecated: true }),
      ),
      id: v.pipe(v.number(), v.description('ID of the category of the license')),
      isPurchased: v.pipe(v.boolean(), v.description('If the license is purchased')),
      name: v.pipe(v.string(), v.description('Name of the category of the license')),
      products: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                domains: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
                endpoints: v.pipe(
                  v.partial(
                    v.object({
                      consoleUrl: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
                      webApiUrl: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
                    }),
                  ),
                  v.metadata({ deprecated: true }),
                ),
                id: v.pipe(v.number(), v.description('ID of the product')),
                name: v.pipe(v.string(), v.description('Name of the product')),
              }),
            ),
            v.description('Object representing products of licenses'),
          ),
        ),
        v.description('Array of products'),
      ),
    }),
  ),
  v.description('Object representing licenses'),
)

export type LicenseItems = v.InferOutput<typeof LicenseItemsSchema>

export const SiteItemsSchema = v.pipe(
  v.partial(
    v.object({
      LV: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      aliases: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
      domains: v.pipe(v.nullable(v.array(v.string())), v.metadata({ deprecated: true })),
      hosts: v.pipe(v.array(v.string()), v.description('Hosts associated to the store')),
      id: v.pipe(v.number(), v.description('ID of the store')),
      logo: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      monetaryUnitId: v.pipe(v.number(), v.metadata({ deprecated: true })),
      name: v.pipe(v.string(), v.description('Store name')),
      tradingName: v.pipe(v.string(), v.description('Trading name of the store')),
    }),
  ),
  v.description('Object containing complete information from a store'),
)

export type SiteItems = v.InferOutput<typeof SiteItemsSchema>

export const AccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(v.string(), v.description('Account name')),
      address: v.pipe(v.nullable(v.string()), v.description('Address of contact')),
      appKey: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
            token: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
          }),
        ),
        v.description('Deprecated. Check appKeys object for all appKeys'),
        v.metadata({ deprecated: true }),
      ),
      appKeys: v.pipe(v.array(AppKeyItemsSchema), v.description('Array of application keys')),
      city: v.pipe(v.nullable(v.string()), v.description('City of contact')),
      cnpj: v.pipe(v.nullable(v.string()), v.description('CNPJ (Tax ID) of account')),
      companyName: v.pipe(v.string(), v.description('Company name')),
      complement: v.pipe(v.nullable(v.string()), v.description('Additional address of contact')),
      contact: v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('Email of the contact')),
          name: v.pipe(v.string(), v.description('Name of the contact')),
          phone: v.pipe(v.string(), v.description('Phone of the contact')),
        }),
      ),
      country: v.pipe(v.nullable(v.string()), v.description('Country of contact')),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the account was created'),
      ),
      defaultUrl: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      district: v.pipe(v.nullable(v.string()), v.description('Neighborhood of contact')),
      hasLogo: v.pipe(v.boolean(), v.description('If logo has been setup')),
      haveParentAccount: v.pipe(v.boolean(), v.description('If it has a parent account')),
      hosts: v.pipe(v.array(v.string()), v.description('Hosts of all stores')),
      id: v.pipe(v.string(), v.description('ID of the account')),
      inactivationDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date when the account was deactivated'),
      ),
      isActive: v.pipe(v.boolean(), v.description('If account is active or not')),
      isOperating: v.pipe(v.boolean(), v.description('If it is in production')),
      licenses: v.pipe(v.array(LicenseItemsSchema), v.description('Licenses of the account')),
      logo: v.pipe(v.nullable(v.string()), v.description('Filename of account logo')),
      lv: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      name: v.pipe(v.string(), v.description('Trading name')),
      number: v.pipe(v.nullable(v.string()), v.description('Number of the address of contact')),
      operationDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date when the account went into production'),
      ),
      parentAccountId: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the parent account'),
      ),
      parentAccountName: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the parent account'),
      ),
      postalCode: v.pipe(v.nullable(v.string()), v.description('Zip Code of contact')),
      sites: v.pipe(
        v.array(SiteItemsSchema),
        v.description('Array of objects representing a store'),
      ),
      sponsor: v.pipe(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.description('Email of the sponsor user')),
            name: v.pipe(v.string(), v.description('Name of the sponsor user')),
            phone: v.pipe(v.string(), v.description('Phone of the sponsor user')),
          }),
        ),
        v.description('Object representing the sponsor user'),
      ),
      state: v.pipe(v.nullable(v.string()), v.description('State/Province of contact')),
      telephone: v.pipe(v.string(), v.description('Telephone of contact')),
      tradingName: v.pipe(v.string(), v.description('Trading name')),
    }),
  ),
  v.description('Successful response for `/api/vlm/account`'),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.description('Email of the user')),
    name: v.pipe(v.string(), v.description('Name of the user')),
  }),
  v.description('Request body for creating users'),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const CreatenewappkeyRequestSchema = v.pipe(
  v.object({ label: v.pipe(v.string(), v.description('Label for application key')) }),
  v.description('Request body for creating new application key (/api/vlm/appkeys)'),
)

export type CreatenewappkeyRequest = v.InferOutput<typeof CreatenewappkeyRequestSchema>

export const CreatenewappkeyResponseSchema = v.pipe(
  v.object({
    appKey: v.pipe(v.string(), v.description('AppKey (Access Key in the license manager UI)')),
    appToken: v.pipe(v.string(), v.description('Secret of application key')),
    createdIn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of creation of application key'),
    ),
    id: v.pipe(v.string(), v.description('ID of application key')),
    isActive: v.pipe(v.boolean(), v.description('If the application key is active')),
    label: v.pipe(v.string(), v.description('Label for application key')),
  }),
  v.description('Response body of sucessful call to /api/vlm/appkeys'),
)

export type CreatenewappkeyResponse = v.InferOutput<typeof CreatenewappkeyResponseSchema>

export const GetappkeysfromaccountSchema = v.pipe(
  v.object({
    appKey: v.pipe(v.string(), v.description('AppKey (Access Key in the license manager UI)')),
    createdIn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of creation of application key'),
    ),
    id: v.pipe(v.string(), v.description('ID of application key')),
    isActive: v.pipe(v.boolean(), v.description('If the application key is active')),
    label: v.pipe(v.string(), v.description('Label for application key')),
  }),
  v.description('Response body for getting all application keys from the account'),
)

export type Getappkeysfromaccount = v.InferOutput<typeof GetappkeysfromaccountSchema>

export const ProductItemsSchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      categoryName: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      consoleUrlMask: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      id: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      name: v.pipe(v.string(), v.description('Name of the product')),
      productResources: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      url: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      urlConfiguration: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      webApiUrlMask: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    }),
  ),
  v.description('Object representing products'),
)

export type ProductItems = v.InferOutput<typeof ProductItemsSchema>

export const RoleItemsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the role')),
      isAdmin: v.pipe(v.boolean(), v.description('If the role is admin')),
      logins: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      name: v.pipe(v.string(), v.description('Name of the role')),
      products: v.pipe(v.array(ProductItemsSchema), v.description('Array of product objects')),
      resources: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
      roleType: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 for custom roles, and 0 otherwise'),
      ),
    }),
  ),
  v.description('Object representing roles'),
)

export type RoleItems = v.InferOutput<typeof RoleItemsSchema>

export const PagingSchema = v.pipe(
  v.object({
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number')),
    pages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total of pages')),
    perPage: v.pipe(v.pipe(v.number(), v.integer()), v.description('Items per page')),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total of items')),
  }),
  v.description('Paging object'),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const ListRolesResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(RoleItemsSchema), v.description('Array of role objects')),
      paging: PagingSchema,
    }),
  ),
  v.description('Response body for listing all roles'),
)

export type ListRolesResponse = v.InferOutput<typeof ListRolesResponseSchema>

export const UserItemsSchema = v.pipe(
  v.partial(
    v.object({
      accountNames: v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(0)),
        v.description('Array of account names'),
      ),
      email: v.pipe(v.string(), v.description('Email of the user')),
      id: v.pipe(v.string(), v.description('ID of the user')),
      isAdmin: v.pipe(v.boolean(), v.description('If user is admin')),
      isBlocked: v.pipe(v.boolean(), v.description('If user is blocked')),
      isReliable: v.pipe(v.boolean(), v.description('For internal use only')),
      name: v.pipe(v.string(), v.description('Name of the user')),
      roles: v.pipe(v.pipe(v.array(v.string()), v.maxLength(0)), v.description('Array of roles')),
    }),
  ),
  v.description('Object representing users'),
)

export type UserItems = v.InferOutput<typeof UserItemsSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(UserItemsSchema), v.description('Array of user objects')),
      paging: PagingSchema,
    }),
  ),
  v.description('Response body for listing all users'),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const StoreItemsSchema = v.pipe(
  v.partial(
    v.object({
      hosts: v.pipe(
        v.array(v.string()),
        v.description('Array of hosts corresponding to the store'),
      ),
      id: v.pipe(v.number(), v.description('ID of the store')),
      name: v.pipe(v.string(), v.description('Name of the store')),
    }),
  ),
  v.description('Object containing summarized information from a store'),
)

export type StoreItems = v.InferOutput<typeof StoreItemsSchema>

export const UpdateappkeyRequestSchema = v.pipe(
  v.object({
    isActive: v.pipe(
      v.boolean(),
      v.description('If the application key should be active or inactive'),
    ),
  }),
  v.description('Request body for activating/deactivating application keys'),
)

export type UpdateappkeyRequest = v.InferOutput<typeof UpdateappkeyRequestSchema>

export const VLMErrorSchema = v.pipe(
  v.partial(
    v.object({
      Detais: v.pipe(v.nullable(v.string()), v.description('Details of error')),
      HttpStatusCode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Status code of HTTP response'),
      ),
      Message: v.pipe(v.string(), v.description('Error message')),
      VLMErrorCode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Error code for License Manager'),
      ),
    }),
  ),
  v.description('Object representing VLMError'),
)

export type VLMError = v.InferOutput<typeof VLMErrorSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiLicenseManagerSitePvtLoginsListPagedHandler = defineHandler({
  query: v.object({
    numItems: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'name'),
    sortType: v.optional(v.string(), 'ASC'),
  }),
  header: v.object({ 'content-type': v.optional(v.string(), 'application/json') }),
  response: ListUsersResponseSchema,
})

export const getApiLicenseManagerSitePvtRolesListPagedHandler = defineHandler({
  query: v.object({
    numItems: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'id'),
    sortType: v.optional(v.string(), 'ASC'),
  }),
  header: v.object({ 'content-type': v.optional(v.string(), 'application/json') }),
  response: ListRolesResponseSchema,
})

export const postApiLicenseManagerUsersHandler = defineHandler({
  json: CreateUserRequestSchema,
  response: v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Email of user')),
      id: v.pipe(v.string(), v.description('ID of user')),
      name: v.pipe(v.string(), v.description('Name of user')),
    }),
  ),
})

export const getApiLicenseManagerUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Email of user')),
      id: v.pipe(v.string(), v.description('ID of user')),
      name: v.pipe(v.string(), v.description('Name of user')),
    }),
  ),
})

export const getApiLicenseManagerUsersUserIdRolesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('ID of role'),
          ),
          name: v.pipe(v.string(), v.description('Name of role')),
        }),
      ),
    ),
    v.description('Array of role objects'),
  ),
})

export const putApiLicenseManagerUsersUserIdRolesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.pipe(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description('Array containing IDs of the roles'),
  ),
})

export const deleteApiLicenseManagerUsersUserIdRolesRoleIdHandler = defineHandler({
  param: v.object({ userId: v.string(), roleId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getApiVlmAccountHandler = defineHandler({ response: AccountResponseSchema })

export const getApiVlmAccountStoresHandler = defineHandler({
  response: v.pipe(v.array(StoreItemsSchema), v.description('Array of store objects')),
})

export const getApiVlmAppkeysHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.pipe(v.array(GetappkeysfromaccountSchema), v.description('Array of AppKeys object')),
})

export const postApiVlmAppkeysHandler = defineHandler({
  json: CreatenewappkeyRequestSchema,
  response: CreatenewappkeyResponseSchema,
})

export const putApiVlmAppkeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateappkeyRequestSchema,
})
