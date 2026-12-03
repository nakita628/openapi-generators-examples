import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiLicenseManagerSitePvtLoginsListPagedQueryKey(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/license-manager/site/pvt/logins/list/paged', keyArgs] as const
}

export function getApiLicenseManagerSitePvtLoginsListPagedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLicenseManagerSitePvtLoginsListPagedQueryKey>
  >({
    queryKey: getApiLicenseManagerSitePvtLoginsListPagedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['license-manager'].site.pvt.logins.list.paged.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLicenseManagerSitePvtLoginsListPaged<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLicenseManagerSitePvtLoginsListPagedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLicenseManagerSitePvtLoginsListPagedQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiLicenseManagerSitePvtRolesListPagedQueryKey(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/license-manager/site/pvt/roles/list/paged', keyArgs] as const
}

export function getApiLicenseManagerSitePvtRolesListPagedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLicenseManagerSitePvtRolesListPagedQueryKey>
  >({
    queryKey: getApiLicenseManagerSitePvtRolesListPagedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['license-manager'].site.pvt.roles.list.paged.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLicenseManagerSitePvtRolesListPaged<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLicenseManagerSitePvtRolesListPagedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLicenseManagerSitePvtRolesListPagedQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostApiLicenseManagerUsersMutationKey() {
  return ['api', '/api/license-manager/users', 'POST'] as const
}

export function getPostApiLicenseManagerUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['license-manager']['users']['post']>[0]
      options?: Parameters<(typeof client.api)['license-manager']['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLicenseManagerUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['license-manager'].users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLicenseManagerUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['license-manager']['users']['post']>[0]
          options?: Parameters<(typeof client.api)['license-manager']['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLicenseManagerUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLicenseManagerUsersUserIdQueryKey(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
) {
  return ['api', '/api/license-manager/users/{userId}', params] as const
}

export function getApiLicenseManagerUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLicenseManagerUsersUserIdQueryKey>
  >({
    queryKey: getApiLicenseManagerUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['license-manager']
        .users(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLicenseManagerUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLicenseManagerUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLicenseManagerUsersUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiLicenseManagerUsersUserIdRolesQueryKey(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
) {
  return ['api', '/api/license-manager/users/{userId}/roles', params] as const
}

export function getApiLicenseManagerUsersUserIdRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLicenseManagerUsersUserIdRolesQueryKey>
  >({
    queryKey: getApiLicenseManagerUsersUserIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['license-manager']
        .users(params)
        .roles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLicenseManagerUsersUserIdRoles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLicenseManagerUsersUserIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLicenseManagerUsersUserIdRolesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiLicenseManagerUsersUserIdRolesMutationKey() {
  return ['api', '/api/license-manager/users/{userId}/roles', 'PUT'] as const
}

export function getPutApiLicenseManagerUsersUserIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['license-manager']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLicenseManagerUsersUserIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['license-manager']
        .users(params)
        .roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLicenseManagerUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['license-manager']['users']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLicenseManagerUsersUserIdRolesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiLicenseManagerUsersUserIdRolesRoleIdMutationKey() {
  return ['api', '/api/license-manager/users/{userId}/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteApiLicenseManagerUsersUserIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLicenseManagerUsersUserIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['license-manager']
        .users(params)
        .roles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLicenseManagerUsersUserIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['license-manager']['users']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api)['license-manager']['users']>['roles']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.api)['license-manager']['users']>['roles']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.api)['license-manager']['users']>['roles']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<(typeof client.api)['license-manager']['users']>['roles']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLicenseManagerUsersUserIdRolesRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiVlmAccountQueryKey() {
  return ['api', '/api/vlm/account'] as const
}

export function getApiVlmAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.get>>['error'], null>,
>(options?: Parameters<typeof client.api.vlm.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVlmAccountQueryKey>
  >({
    queryKey: getApiVlmAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.vlm.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVlmAccount<
  TData = Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVlmAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.vlm.account.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVlmAccountQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiVlmAccountStoresQueryKey() {
  return ['api', '/api/vlm/account/stores'] as const
}

export function getApiVlmAccountStoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>['error'], null>,
>(options?: Parameters<typeof client.api.vlm.account.stores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVlmAccountStoresQueryKey>
  >({
    queryKey: getApiVlmAccountStoresQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.vlm.account.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVlmAccountStores<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiVlmAccountStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.vlm.account.stores.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVlmAccountStoresQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiVlmAppkeysQueryKey() {
  return ['api', '/api/vlm/appkeys'] as const
}

export function getApiVlmAppkeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>['error'], null>,
>(options: Parameters<typeof client.api.vlm.appkeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVlmAppkeysQueryKey>
  >({
    queryKey: getApiVlmAppkeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.vlm.appkeys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiVlmAppkeys<
  TData = Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVlmAppkeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.vlm.appkeys.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiVlmAppkeysQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiVlmAppkeysMutationKey() {
  return ['api', '/api/vlm/appkeys', 'POST'] as const
}

export function getPostApiVlmAppkeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.vlm.appkeys.post>[0]
      options?: Parameters<typeof client.api.vlm.appkeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVlmAppkeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.vlm.appkeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiVlmAppkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.vlm.appkeys.post>[0]
          options?: Parameters<typeof client.api.vlm.appkeys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiVlmAppkeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutApiVlmAppkeysIdMutationKey() {
  return ['api', '/api/vlm/appkeys/{id}', 'PUT'] as const
}

export function getPutApiVlmAppkeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.vlm.appkeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiVlmAppkeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.vlm.appkeys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiVlmAppkeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.vlm.appkeys>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiVlmAppkeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
