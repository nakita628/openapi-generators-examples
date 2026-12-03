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

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getV1alpha1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
) {
  return ['v1alpha1', '/v1alpha1/{name}', toValue(params)] as const
}

export function getV1alpha1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PATCH'] as const
}

export function getPatchV1alpha1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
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
  const mutationDefaults = getPatchV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1NameLdapssettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
) {
  return ['v1alpha1', '/v1alpha1/{name}/ldapssettings', toValue(params)] as const
}

export function getV1alpha1NameLdapssettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1NameLdapssettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .ldapssettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1NameLdapssettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1NameLdapssettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1NameLdapssettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .ldapssettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1alpha1NameLdapssettingsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}/ldapssettings', 'PATCH'] as const
}

export function getPatchV1alpha1NameLdapssettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alpha1NameLdapssettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .ldapssettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alpha1NameLdapssettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[1]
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
  const mutationDefaults = getPatchV1alpha1NameLdapssettingsMutationOptions<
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

export function getV1alpha1NameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}/locations', toValue(params), keyArgs] as const
}

export function getV1alpha1NameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1NameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1NameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1NameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1alpha1NameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}/operations', toValue(params), keyArgs] as const
}

export function getV1alpha1NameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1NameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1NameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1NameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1alpha1ParentBackupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/backups', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentBackupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentBackupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentBackups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentBackupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .backups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentBackupsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/backups', 'POST'] as const
}

export function getPostV1alpha1ParentBackupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).backups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1ParentBackupsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/domains', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentDomainsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentDomainsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentDomainsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/domains', 'POST'] as const
}

export function getPostV1alpha1ParentDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1ParentDomainsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentPeeringsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/peerings', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentPeeringsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentPeeringsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .peerings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentPeerings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentPeeringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentPeeringsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .peerings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentPeeringsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/peerings', 'POST'] as const
}

export function getPostV1alpha1ParentPeeringsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentPeeringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).peerings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentPeerings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1ParentPeeringsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentSqlIntegrationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/sqlIntegrations', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentSqlIntegrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentSqlIntegrationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .sqlIntegrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentSqlIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentSqlIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentSqlIntegrationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .sqlIntegrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
