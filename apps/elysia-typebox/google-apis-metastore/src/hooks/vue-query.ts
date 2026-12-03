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

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
) {
  return ['v1beta', '/v1beta/{name}', toValue(params)] as const
}

export function getV1betaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'DELETE'] as const
}

export function getDeleteV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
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
  const mutationDefaults = getDeleteV1betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'PATCH'] as const
}

export function getPatchV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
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
  const mutationDefaults = getPatchV1betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaNameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{name}/locations', toValue(params), keyArgs] as const
}

export function getV1betaNameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaNameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaNameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaNameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaNameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1betaNameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{name}/operations', toValue(params), keyArgs] as const
}

export function getV1betaNameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaNameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaNameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaNameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1betaParentBackupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['backups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/backups', toValue(params), keyArgs] as const
}

export function getV1betaParentBackupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['backups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentBackupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentBackups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['backups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentBackupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .backups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentBackupsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/backups', 'POST'] as const
}

export function getPostV1betaParentBackupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['backups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['backups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).backups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['backups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['backups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['backups']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentBackupsMutationOptions<TError, TOnMutateResult>(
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

export function getV1betaParentFederationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['federations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/federations', toValue(params), keyArgs] as const
}

export function getV1betaParentFederationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['federations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentFederationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .federations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentFederations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentFederationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['federations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentFederationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .federations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentFederationsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/federations', 'POST'] as const
}

export function getPostV1betaParentFederationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['federations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['federations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentFederationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).federations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentFederations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['federations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['federations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['federations']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentFederationsMutationOptions<TError, TOnMutateResult>(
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

export function getV1betaParentMetadataImportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/metadataImports', toValue(params), keyArgs] as const
}

export function getV1betaParentMetadataImportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentMetadataImportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .metadataImports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentMetadataImports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentMetadataImportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentMetadataImportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .metadataImports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentMetadataImportsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/metadataImports', 'POST'] as const
}

export function getPostV1betaParentMetadataImportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentMetadataImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .metadataImports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentMetadataImports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['metadataImports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['metadataImports']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentMetadataImportsMutationOptions<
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

export function getV1betaParentServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/services', toValue(params), keyArgs] as const
}

export function getV1betaParentServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaParentServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaParentServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaParentServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaParentServicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaParentServicesMutationKey() {
  return ['v1beta', '/v1beta/{parent}/services', 'POST'] as const
}

export function getPostV1betaParentServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['services']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['services']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(toValue(params)).services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['services']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['services']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['services']['post']>[1]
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
  const mutationDefaults = getPostV1betaParentServicesMutationOptions<TError, TOnMutateResult>(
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
