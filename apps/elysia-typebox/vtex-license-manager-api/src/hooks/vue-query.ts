import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getApiLicenseManagerSitePvtLoginsListPagedQueryOptions(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
  >[0],
) {
  return {
    queryKey: getApiLicenseManagerSitePvtLoginsListPagedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['license-manager'].site.pvt.logins.list.paged.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLicenseManagerSitePvtLoginsListPaged<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLicenseManagerSitePvtLoginsListPagedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLicenseManagerSitePvtLoginsListPagedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['license-manager'].site.pvt.logins.list.paged.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLicenseManagerSitePvtRolesListPagedQueryKey(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/license-manager/site/pvt/roles/list/paged', keyArgs] as const
}

export function getApiLicenseManagerSitePvtRolesListPagedQueryOptions(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0],
) {
  return {
    queryKey: getApiLicenseManagerSitePvtRolesListPagedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['license-manager'].site.pvt.roles.list.paged.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLicenseManagerSitePvtRolesListPaged<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLicenseManagerSitePvtRolesListPagedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLicenseManagerSitePvtRolesListPagedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['license-manager'].site.pvt.roles.list.paged.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiLicenseManagerUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLicenseManagerUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLicenseManagerUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
) {
  return ['api', '/api/license-manager/users/{userId}', toValue(params)] as const
}

export function getApiLicenseManagerUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  options: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLicenseManagerUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['license-manager']
        .users(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLicenseManagerUsersUserId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLicenseManagerUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLicenseManagerUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['license-manager']
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLicenseManagerUsersUserIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
) {
  return ['api', '/api/license-manager/users/{userId}/roles', toValue(params)] as const
}

export function getApiLicenseManagerUsersUserIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiLicenseManagerUsersUserIdRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['license-manager']
        .users(toValue(params))
        .roles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLicenseManagerUsersUserIdRoles<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLicenseManagerUsersUserIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLicenseManagerUsersUserIdRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['license-manager']
          .users(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>) {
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
        .users(toValue(params))
        .roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLicenseManagerUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
              >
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiLicenseManagerUsersUserIdRolesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>[0]
  >,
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
        .users(toValue(params))
        .roles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLicenseManagerUsersUserIdRolesRoleId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['license-manager']['users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLicenseManagerUsersUserIdRolesRoleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVlmAccountQueryKey() {
  return ['api', '/api/vlm/account'] as const
}

export function getApiVlmAccountQueryOptions(
  options?: Parameters<typeof client.api.vlm.account.get>[0],
) {
  return {
    queryKey: getApiVlmAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.vlm.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVlmAccount<
  TData = Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
          ReturnType<typeof getApiVlmAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.vlm.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVlmAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.vlm.account.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVlmAccountStoresQueryKey() {
  return ['api', '/api/vlm/account/stores'] as const
}

export function getApiVlmAccountStoresQueryOptions(
  options?: Parameters<typeof client.api.vlm.account.stores.get>[0],
) {
  return {
    queryKey: getApiVlmAccountStoresQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.vlm.account.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVlmAccountStores<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVlmAccountStoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.vlm.account.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVlmAccountStoresQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.vlm.account.stores.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVlmAppkeysQueryKey() {
  return ['api', '/api/vlm/appkeys'] as const
}

export function getApiVlmAppkeysQueryOptions(
  options: Parameters<typeof client.api.vlm.appkeys.get>[0],
) {
  return {
    queryKey: getApiVlmAppkeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.vlm.appkeys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVlmAppkeys<
  TData = Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
          ReturnType<typeof getApiVlmAppkeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.vlm.appkeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVlmAppkeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.vlm.appkeys.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiVlmAppkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.vlm.appkeys.post>[0]
            options?: Parameters<typeof client.api.vlm.appkeys.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiVlmAppkeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.vlm.appkeys>[0]>) {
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
      const { data, error } = await client.api.vlm.appkeys(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiVlmAppkeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.vlm.appkeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiVlmAppkeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
