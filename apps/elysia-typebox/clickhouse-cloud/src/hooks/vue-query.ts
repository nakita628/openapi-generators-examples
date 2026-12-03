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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1WhoamiQueryKey() {
  return ['v1', '/v1/whoami'] as const
}

export function getV1WhoamiQueryOptions(options?: Parameters<typeof client.v1.whoami.get>[0]) {
  return {
    queryKey: getV1WhoamiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Whoami<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WhoamiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WhoamiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.whoami.get({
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

export function getV1OrganizationsQueryKey(
  options?: Parameters<typeof client.v1.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations', keyArgs] as const
}

export function getV1OrganizationsQueryOptions(
  options?: Parameters<typeof client.v1.organizations.get>[0],
) {
  return {
    queryKey: getV1OrganizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OrganizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.organizations.get({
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

export function getV1OrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1.organizations(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/prometheus', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdPrometheusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdPrometheusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPrometheusQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .prometheus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/prometheus/discovery',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .prometheus.discovery.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPrometheusDiscoveryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .prometheus.discovery.get({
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

export function getV1OrganizationsOrganizationIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/roles', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdRolesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdRolesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .roles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/roles/{roleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdRolesRoleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdRolesRoleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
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
        .organizations(toValue(params))
        .roles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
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
        .organizations(toValue(params))
        .roles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/quotas', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdQuotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['quotas']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdQuotasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdQuotasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .quotas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/quotas/{quotaCode}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .quotas(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdQuotasQuotaCodeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .quotas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServiceProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/serviceProfiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServiceProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServiceProfilesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .serviceProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdServiceProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServiceProfilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .serviceProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPreviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/previews', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdPreviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['previews']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdPreviewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .previews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPreviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdPreviewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .previews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['previews']>[0]>,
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
        .organizations(toValue(params))
        .previews(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['previews']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/services', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpointConfig',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['privateEndpointConfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .privateEndpointConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .privateEndpointConfig.get({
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

export function getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['serviceQueryEndpoint']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .serviceQueryEndpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .serviceQueryEndpoint.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['scaling']['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['password']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['password']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/prometheus',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdPrometheusQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .prometheus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .scalingSchedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .scalingSchedule.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .upgradeWindow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .upgradeWindow.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .jwtProviders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .jwtProviders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .jwtProviders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .jwtProviders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .jwtProviders(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .jwtProviders(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickhouseSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickhouseSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickhouseSettings']['schema']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickhouseSettings.schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickhouseSettings.schema.get({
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

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickhouseSettings(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickhouseSettings(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickhouseSettings(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backups',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdBackupsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .backups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backups/{backupId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .backups(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .backups(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshots',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['snapshots']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['snapshots']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .snapshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshots/{snapshotId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .snapshots(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .snapshots(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupConfiguration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .backupConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .backupConfiguration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['snapshotConfiguration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .snapshotConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .snapshotConfiguration.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['replicaAwareRouting']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .replicaAwareRouting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .replicaAwareRouting.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .backupBucket.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .backupBucket.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/keys', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdKeysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .keys.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/keys/{keyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdKeysKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdKeysKeyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .keys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdKeysKeyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdKeysKeyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .keys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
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
        .organizations(toValue(params))
        .keys(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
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
        .organizations(toValue(params))
        .keys(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/members', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdMembersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/members/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdMembersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdMembersUserIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdMembersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdMembersUserIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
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
        .organizations(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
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
        .organizations(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/invitations', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdInvitationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdInvitationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .invitations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .invitations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.organizations>['invitations']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/invitations/{invitationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .invitations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdInvitationsInvitationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .invitations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0]
  >,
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
        .organizations(toValue(params))
        .invitations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/activities', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdActivitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdActivitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .activities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/activities/{activityId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdActivitiesActivityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .activities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdActivitiesActivityIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .activities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdNotificationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/notifications',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdNotificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdNotificationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdNotificationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdNotificationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .notifications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdNotificationTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/notificationTypes', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdNotificationTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdNotificationTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .notificationTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdNotificationTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdNotificationTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .notificationTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['members']>['notificationSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['members']>['notificationSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .members(toValue(params2))
        .notificationSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .members(toValue(params2))
          .notificationSettings.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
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
        .organizations(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/usageCost', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdUsageCostQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdUsageCostQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .usageCost.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdUsageCostQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdUsageCostQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .usageCost.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/inferenceUsageCost',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdInferenceUsageCostQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .inferenceUsageCost.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdInferenceUsageCostQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .inferenceUsageCost.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdActiveBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/activeBalances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdActiveBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdActiveBalancesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .activeBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdActiveBalancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdActiveBalancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .activeBalances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdCreditBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/creditBalances', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdCreditBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdCreditBalancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .creditBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdCreditBalancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdCreditBalancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .creditBalances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/context',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipes']['context']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes.context.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipes.context.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
    >['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipes(toValue(params3))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesCdcScaling']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipesCdcScaling.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipesCdcScaling.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['dashboards']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.dashboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.dashboards.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.dashboards(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.dashboards(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.dashboards(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.dashboards(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['alerts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.alerts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['sources']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.sources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.sources(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.sources(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.sources(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.sources(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.alerts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.alerts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.alerts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.alerts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.alerts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.alerts(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['webhooks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.webhooks(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.webhooks(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.roles(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack.roles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.roles(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack.roles(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack['saved-searches'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack['saved-searches'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack['saved-searches'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickstack['saved-searches'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack['saved-searches'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickstack['saved-searches'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/postgres', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdPostgresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdPostgresQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdPostgresQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
) {
  return ['v1', '/v1/organizations/{organizationId}/postgres/prometheus', toValue(params)] as const
}

export function getV1OrganizationsOrganizationIdPostgresPrometheusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres.prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdPostgresPrometheusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres.prometheus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/caCertificates',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .caCertificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .caCertificates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['password']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['password']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdConfigQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['postgres']
                >['config']['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/prometheus',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .prometheus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .prometheus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/metrics',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .metrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .privateEndpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .privateEndpoint.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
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
        .organizations(toValue(params))
        .postgres(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/backups',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .backups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .slowQueryPatterns.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .slowQueryPatterns.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .slowQueryPatterns(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .slowQueryPatterns(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/blockingQueries',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .blockingQueries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .blockingQueries.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/logs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .postgres(toValue(params2))
        .logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPostgresPostgresIdLogsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .postgres(toValue(params2))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/privateEndpointConfig',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .privateEndpointConfig.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdPrivateEndpointConfigQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .privateEndpointConfig.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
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
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .byocInfrastructure(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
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
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['byocInfrastructure']
                >['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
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
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['byocInfrastructure']
                >['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/progress',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['progress']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .byocInfrastructure(toValue(params2))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/tags',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .byocInfrastructure(toValue(params2))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/privateEndpointConfig',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['byocInfrastructure']
    >['privateEndpointConfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
        .privateEndpointConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .byocInfrastructure(toValue(params2))
          .privateEndpointConfig.get({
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

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['byocInfrastructure']
    >['customerAuthorizedAccess']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
        .customerAuthorizedAccess.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .byocInfrastructure(toValue(params2))
          .customerAuthorizedAccess.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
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
        .organizations(toValue(params))
        .byocInfrastructure(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipesReversePrivateEndpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipesReversePrivateEndpoints.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipesReversePrivateEndpoints(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          .clickpipesReversePrivateEndpoints(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipesReversePrivateEndpoints(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        .clickpipesReversePrivateEndpoints(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        ['query-api-endpoints'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          ['query-api-endpoints'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        ['query-api-endpoints'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          ['query-api-endpoints'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        ['query-api-endpoints'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        ['query-api-endpoints'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        ['saved-queries'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          ['saved-queries'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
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
        .organizations(toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .services(toValue(params2))
        ['saved-queries'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.organizations>['services']
                  >['saved-queries']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.organizations>['services']
                  >['saved-queries']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .services(toValue(params2))
          ['saved-queries'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        ['saved-queries'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.organizations>['services']
                  >['saved-queries']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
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
        .organizations(toValue(params))
        .services(toValue(params2))
        ['saved-queries'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.organizations>['services']
                  >['saved-queries']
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/udfs', toValue(params), keyArgs] as const
}

export function getV1OrganizationsOrganizationIdUdfsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OrganizationsOrganizationIdUdfsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .udfs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdUdfsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OrganizationsOrganizationIdUdfsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .udfs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>) {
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
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .udfs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdUdfsFunctionNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .udfs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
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
        .organizations(toValue(params))
        .udfs(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .udfs(toValue(params2))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .attachments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .udfs(toValue(params2))
          .attachments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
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
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .attachments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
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
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .attachments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/versions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .organizations(toValue(params))
          .udfs(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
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
        .organizations(toValue(params))
        .udfs(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']>[0]
  >,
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
        .organizations(toValue(params))
        .udfs(toValue(params2))
        .versions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
