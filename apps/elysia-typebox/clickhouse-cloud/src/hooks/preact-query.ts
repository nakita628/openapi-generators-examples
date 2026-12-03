import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1WhoamiQueryKey() {
  return ['v1', '/v1/whoami'] as const
}

export function getV1WhoamiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.whoami.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WhoamiQueryKey>
  >({
    queryKey: getV1WhoamiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Whoami<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Whoami<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OrganizationsQueryKey(
  options?: Parameters<typeof client.v1.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations', keyArgs] as const
}

export function getV1OrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsQueryKey>
  >({
    queryKey: getV1OrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}', params] as const
}

export function getV1OrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdPrometheusQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/prometheus', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdPrometheusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPrometheusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPrometheus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPrometheusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPrometheus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPrometheusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/prometheus/discovery', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .prometheus.discovery.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPrometheusDiscovery<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPrometheusDiscovery<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdRolesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/roles', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdRolesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdRolesMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/roles', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdRolesMutationOptions<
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

export function getV1OrganizationsOrganizationIdRolesRoleIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/roles/{roleId}', params, params2] as const
}

export function getV1OrganizationsOrganizationIdRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdRolesRoleIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdRolesRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdRolesRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdRolesRoleIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .roles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdRolesRoleIdMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdRolesRoleIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/roles/{roleId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .roles(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdRolesRoleIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdQuotasQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/quotas', params] as const
}

export function getV1OrganizationsOrganizationIdQuotasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['quotas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdQuotasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdQuotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['quotas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdQuotasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdQuotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['quotas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdQuotasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/quotas/{quotaCode}', params, params2] as const
}

export function getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .quotas(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdQuotasQuotaCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdQuotasQuotaCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServiceProfilesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/serviceProfiles', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdServiceProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServiceProfilesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServiceProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .serviceProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServiceProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServiceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServiceProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServiceProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServiceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServiceProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPreviewsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/previews', params] as const
}

export function getV1OrganizationsOrganizationIdPreviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['previews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPreviewsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPreviewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .previews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPreviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPreviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['previews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPreviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPreviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPreviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['previews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPreviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdPreviewsPreviewIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/previews/{previewId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdPreviewsPreviewIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['previews']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdPreviewsPreviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .previews(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdPreviewsPreviewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['previews']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdPreviewsPreviewIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/services', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/services', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdServicesMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}', params, params2] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdServicesServiceIdMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdServicesServiceIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpointConfig',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['privateEndpointConfig']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['privateEndpointConfig']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .privateEndpointConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['privateEndpointConfig']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['privateEndpointConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['privateEndpointConfig']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['privateEndpointConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['serviceQueryEndpoint']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .serviceQueryEndpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['serviceQueryEndpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['serviceQueryEndpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .serviceQueryEndpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .serviceQueryEndpoint.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdStateMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}/state', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdServicesServiceIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .state.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdStateMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdScalingMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}/scaling', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdServicesServiceIdScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .scaling.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdScalingMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaScaling',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaScaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaScaling']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaScaling']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaScaling']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .replicaScaling.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaScaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaScaling']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaScaling']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaScaling']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdPasswordMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/password',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdServicesServiceIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['password']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdPasswordMutationOptions<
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

export function getPostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpoint',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['privateEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpoint']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .privateEndpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['privateEndpoint']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpoint']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpoint']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/prometheus',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdPrometheus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['prometheus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdPrometheus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['prometheus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .scalingSchedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .scalingSchedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .scalingSchedule.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .upgradeWindow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .upgradeWindow.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['upgradeWindow']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['upgradeWindow']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['upgradeWindow']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['upgradeWindow']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .upgradeWindow.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['upgradeWindow']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .jwtProviders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdJwtProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['jwtProviders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdJwtProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['jwtProviders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .jwtProviders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdJwtProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['jwtProviders']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .jwtProviders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .jwtProviders(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .jwtProviders(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickhouseSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickhouseSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickhouseSettings']['schema']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['schema']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickhouseSettings.schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['schema']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['schema']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickhouseSettings(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickhouseSettings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickhouseSettings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickhouseSettings(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickhouseSettings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backups',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backups/{backupId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backups(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshots',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdSnapshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdSnapshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshots/{snapshotId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .snapshots(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupConfiguration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupConfiguration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backupConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupConfiguration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['backupConfiguration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupConfiguration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['backupConfiguration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupConfiguration']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backupConfiguration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupConfiguration']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['snapshotConfiguration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['snapshotConfiguration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .snapshotConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['snapshotConfiguration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['snapshotConfiguration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['snapshotConfiguration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['snapshotConfiguration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['snapshotConfiguration']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .snapshotConfiguration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['snapshotConfiguration']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['replicaAwareRouting']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaAwareRouting']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .replicaAwareRouting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaAwareRouting']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['replicaAwareRouting']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaAwareRouting']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['replicaAwareRouting']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaAwareRouting']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .replicaAwareRouting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaAwareRouting']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backupBucket.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backupBucket.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backupBucket.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .backupBucket.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketMutationOptions<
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

export function getV1OrganizationsOrganizationIdKeysQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/keys', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdKeysQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdKeysMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/keys', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdKeysMutationOptions<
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

export function getV1OrganizationsOrganizationIdKeysKeyIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/keys/{keyId}', params, params2] as const
}

export function getV1OrganizationsOrganizationIdKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdKeysKeyIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdKeysKeyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .keys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdKeysKeyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdKeysKeyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdKeysKeyIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/keys/{keyId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .keys(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdKeysKeyIdMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdKeysKeyIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/keys/{keyId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .keys(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdKeysKeyIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdMembersQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/members', params] as const
}

export function getV1OrganizationsOrganizationIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdMembersUserIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', params, params2] as const
}

export function getV1OrganizationsOrganizationIdMembersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdMembersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdMembersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdMembersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdMembersUserIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdInvitationsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/invitations', params] as const
}

export function getV1OrganizationsOrganizationIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdInvitationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdInvitationsMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/invitations', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdInvitationsMutationOptions<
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

export function getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/invitations/{invitationId}',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .invitations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdInvitationsInvitationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdInvitationsInvitationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdInvitationsInvitationIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/invitations/{invitationId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdInvitationsInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdInvitationsInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .invitations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdInvitationsInvitationIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdActivitiesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/activities', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdActivitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdActivitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/activities/{activityId}',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdActivitiesActivityId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdActivitiesActivityId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdNotificationsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/notifications', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdNotificationsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdNotificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdNotificationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdNotificationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdNotificationTypesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/notificationTypes', params] as const
}

export function getV1OrganizationsOrganizationIdNotificationTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdNotificationTypesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdNotificationTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .notificationTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdNotificationTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdNotificationTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdNotificationTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdNotificationTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdNotificationTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdNotificationTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['members']>['notificationSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['members']>['notificationSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['members']
          >['notificationSettings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .notificationSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdMembersUserIdNotificationSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['members']
              >['notificationSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['members']
      >['notificationSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdMembersUserIdNotificationSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['members']
              >['notificationSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['members']
      >['notificationSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['members']
          >['notificationSettings']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .notificationSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['members']
              >['notificationSettings']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsMutationOptions<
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

export function getV1OrganizationsOrganizationIdUsageCostQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/usageCost', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdUsageCostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdUsageCostQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdUsageCostQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .usageCost.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdUsageCost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUsageCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdUsageCostQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdUsageCost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUsageCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdUsageCostQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/inferenceUsageCost', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdInferenceUsageCostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .inferenceUsageCost.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdInferenceUsageCost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdInferenceUsageCostQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdInferenceUsageCost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdInferenceUsageCostQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdActiveBalancesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/activeBalances', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdActiveBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdActiveBalancesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdActiveBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .activeBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdActiveBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdActiveBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdActiveBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdActiveBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdActiveBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdActiveBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdCreditBalancesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/creditBalances', params] as const
}

export function getV1OrganizationsOrganizationIdCreditBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdCreditBalancesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdCreditBalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .creditBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdCreditBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdCreditBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdCreditBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdCreditBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdCreditBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdCreditBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickpipes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/context',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipes']['context']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipes']['context']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes.context.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['context']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipes']['context']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['context']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipes']['context']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
    >['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['settings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/schemaDiscovery',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['schemaDiscovery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipes']['schemaDiscovery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['schemaDiscovery']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['schemaDiscovery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes.schemaDiscovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['schemaDiscovery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['schemaDiscovery']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['schemaDiscovery']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['schemaDiscovery']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/scaling',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['scaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['scaling']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['scaling']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['scaling']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .scaling.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['scaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['scaling']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['scaling']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['scaling']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/state',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['state']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['state']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['state']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['state']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipes(params3)
        .state.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['state']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['state']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['state']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['state']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesCdcScaling']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesCdcScaling']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesCdcScaling.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesCdcScaling']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesCdcScaling']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesCdcScaling']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesCdcScaling']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesCdcScaling']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesCdcScaling.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesCdcScaling']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['dashboards']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.dashboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['dashboards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['dashboards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.dashboards(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.dashboards(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.dashboards(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/validate',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['validate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.dashboards.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['validate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['validate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['validate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['alerts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['alerts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['alerts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['alerts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['alerts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['alerts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['sources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackSources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['sources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackSources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['sources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.sources(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.sources(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.sources(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}/silenced',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts(params3)
        .silenced.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['silenced']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}/silenced',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.alerts(params3)
        .silenced.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['silenced']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['webhooks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['webhooks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['webhooks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['webhooks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksMutationOptions<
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

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/validate',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['validate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.webhooks.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['validate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['validate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['validate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateMutationOptions<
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

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/{clickStackWebhookId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.webhooks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['webhooks']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/{clickStackWebhookId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.webhooks(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['webhooks']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['roles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['roles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.roles(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.roles(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack.roles(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack['saved-searches'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack['saved-searches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack['saved-searches'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack['saved-searches'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickstack['saved-searches'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/postgres', params] as const
}

export function getV1OrganizationsOrganizationIdPostgresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgres<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgres<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdPostgresMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdPostgresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdPostgresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).postgres.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdPostgres<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdPostgresMutationOptions<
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

export function getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/postgres/prometheus', params] as const
}

export function getV1OrganizationsOrganizationIdPostgresPrometheusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres.prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPrometheus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPrometheusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPrometheus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPrometheusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdPostgresPostgresId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdPostgresPostgresIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1OrganizationsOrganizationIdPostgresPostgresIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/caCertificates',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['caCertificates']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .caCertificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['caCertificates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['caCertificates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/restoredService',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['restoredService']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['restoredService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['restoredService']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['restoredService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .restoredService.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['restoredService']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['restoredService']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['restoredService']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['restoredService']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/password',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['password']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdStateMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}/state', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdPostgresPostgresIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .state.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdPostgresPostgresIdStateMutationOptions<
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

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/readReplica',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .readReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['readReplica']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['readReplica']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['readReplica']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaMutationOptions<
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

export function getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}/config', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}/config', 'PATCH'] as const
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdPostgresPostgresIdConfigMutationOptions<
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

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/prometheus',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['prometheus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['prometheus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/metrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .metrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .privateEndpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .privateEndpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .privateEndpoint.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .privateEndpoint.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointMutationOptions<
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

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/backups',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['slowQueryPatterns']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .slowQueryPatterns.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['slowQueryPatterns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['slowQueryPatterns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns/{queryId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .slowQueryPatterns(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['postgres']
                >['slowQueryPatterns']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['postgres']
                >['slowQueryPatterns']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/blockingQueries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['blockingQueries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .blockingQueries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['blockingQueries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['blockingQueries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/logs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .postgres(params2)
        .logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPostgresPostgresIdLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPostgresPostgresIdLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/privateEndpointConfig',
    params,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .privateEndpointConfig.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdPrivateEndpointConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdPrivateEndpointConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/byocInfrastructure', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdByocInfrastructureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdByocInfrastructure<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdByocInfrastructureMutationOptions<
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

export function getPostV1OrganizationsOrganizationIdByocInfrastructureValidateMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/byocInfrastructure/validate', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdByocInfrastructureValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdByocInfrastructureValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdByocInfrastructureValidateMutationOptions<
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

export function getPostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/enrollmentToken',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['enrollmentToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['enrollmentToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['enrollmentToken']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['enrollmentToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .enrollmentToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['enrollmentToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['enrollmentToken']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['enrollmentToken']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['enrollmentToken']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenMutationOptions<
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

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationOptions<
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

export function getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdMutationOptions<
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

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/progress',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['progress']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['progress']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['progress']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['progress']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/tags',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['tags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['tags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/privateEndpointConfig',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['byocInfrastructure']
    >['privateEndpointConfig']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['privateEndpointConfig']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .privateEndpointConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['privateEndpointConfig']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['privateEndpointConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['privateEndpointConfig']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['privateEndpointConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['byocInfrastructure']
    >['customerAuthorizedAccess']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['customerAuthorizedAccess']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .customerAuthorizedAccess.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['customerAuthorizedAccess']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['customerAuthorizedAccess']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['customerAuthorizedAccess']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['customerAuthorizedAccess']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['customerAuthorizedAccess']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .byocInfrastructure(params2)
        .customerAuthorizedAccess.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['customerAuthorizedAccess']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
    params,
    params2,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesReversePrivateEndpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesReversePrivateEndpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey
    >
  >({
    queryKey:
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesReversePrivateEndpoints(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesReversePrivateEndpoints(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    'PATCH',
  ] as const
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        .clickpipesReversePrivateEndpoints(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['query-api-endpoints']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['query-api-endpoints'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['query-api-endpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['query-api-endpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['query-api-endpoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['query-api-endpoints'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey
    >
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['query-api-endpoints'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['query-api-endpoints'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['query-api-endpoints'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['saved-queries'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdSavedQueries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['saved-queries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdSavedQueries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['saved-queries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
    'POST',
  ] as const
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['saved-queries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['saved-queries'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdSavedQueries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['saved-queries']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesMutationOptions<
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

export function getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['saved-queries'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['saved-queries'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .services(params2)
        ['saved-queries'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdUdfUploadsUrlMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfUploads/url', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdUdfUploadsUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdUdfUploadsUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfUploads.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdUdfUploadsUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdUdfUploadsUrlMutationOptions<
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

export function getV1OrganizationsOrganizationIdUdfsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/udfs', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdUdfsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdUdfsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdUdfsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdUdfs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdUdfs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdUdfsMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfs', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdUdfsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdUdfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).udfs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdUdfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdUdfsMutationOptions<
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

export function getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/udfs/{functionName}', params, params2] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdUdfsFunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdUdfsFunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfs/{functionName}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdUdfsFunctionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameMutationOptions<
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

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdUdfsFunctionNameAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdUdfsFunctionNameAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .attachments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    'PUT',
  ] as const
}

export function getPutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .attachments(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .attachments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdUdfsFunctionNameVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdUdfsFunctionNameVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdUdfsFunctionNameVersionsMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfs/{functionName}/versions', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdUdfsFunctionNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdUdfsFunctionNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdUdfsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1OrganizationsOrganizationIdUdfsFunctionNameVersionsMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionMutationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/versions/{version}',
    'DELETE',
  ] as const
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .udfs(params2)
        .versions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
