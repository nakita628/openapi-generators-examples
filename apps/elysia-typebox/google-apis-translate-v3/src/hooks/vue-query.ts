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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return ['v3', '/v3/{name}', toValue(params)] as const
}

export function getV3NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'DELETE'] as const
}

export function getDeleteV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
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
  const mutationDefaults = getDeleteV3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'PATCH'] as const
}

export function getPatchV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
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
  const mutationDefaults = getPatchV3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3NameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/locations', toValue(params), keyArgs] as const
}

export function getV3NameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3NameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3NameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3NameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/operations', toValue(params), keyArgs] as const
}

export function getV3NameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3NameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3NameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3NameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentAdaptiveMtDatasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/adaptiveMtDatasets', toValue(params), keyArgs] as const
}

export function getV3ParentAdaptiveMtDatasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentAdaptiveMtDatasetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .adaptiveMtDatasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentAdaptiveMtDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentAdaptiveMtDatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentAdaptiveMtDatasetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .adaptiveMtDatasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3ParentAdaptiveMtDatasetsMutationKey() {
  return ['v3', '/v3/{parent}/adaptiveMtDatasets', 'POST'] as const
}

export function getPostV3ParentAdaptiveMtDatasetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentAdaptiveMtDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3(toValue(params))
        .adaptiveMtDatasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentAdaptiveMtDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtDatasets']['post']>[1]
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
  const mutationDefaults = getPostV3ParentAdaptiveMtDatasetsMutationOptions<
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

export function getV3ParentAdaptiveMtFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/adaptiveMtFiles', toValue(params), keyArgs] as const
}

export function getV3ParentAdaptiveMtFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentAdaptiveMtFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .adaptiveMtFiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentAdaptiveMtFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentAdaptiveMtFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentAdaptiveMtFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .adaptiveMtFiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentAdaptiveMtSentencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/adaptiveMtSentences', toValue(params), keyArgs] as const
}

export function getV3ParentAdaptiveMtSentencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentAdaptiveMtSentencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .adaptiveMtSentences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentAdaptiveMtSentences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentAdaptiveMtSentencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['adaptiveMtSentences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentAdaptiveMtSentencesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .adaptiveMtSentences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentDatasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['datasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/datasets', toValue(params), keyArgs] as const
}

export function getV3ParentDatasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['datasets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentDatasetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentDatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentDatasetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .datasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3ParentDatasetsMutationKey() {
  return ['v3', '/v3/{parent}/datasets', 'POST'] as const
}

export function getPostV3ParentDatasetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['datasets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['datasets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(toValue(params)).datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['datasets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['datasets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['datasets']['post']>[1]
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
  const mutationDefaults = getPostV3ParentDatasetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3ParentExamplesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/examples', toValue(params), keyArgs] as const
}

export function getV3ParentExamplesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['examples']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentExamplesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .examples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['examples']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['examples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['examples']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentExamplesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentExamplesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .examples.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ParentGlossariesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['glossaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/glossaries', toValue(params), keyArgs] as const
}

export function getV3ParentGlossariesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['glossaries']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentGlossariesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .glossaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentGlossaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentGlossariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['glossaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentGlossariesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .glossaries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3ParentGlossariesMutationKey() {
  return ['v3', '/v3/{parent}/glossaries', 'POST'] as const
}

export function getPostV3ParentGlossariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['glossaries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['glossaries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentGlossariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(toValue(params)).glossaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentGlossaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['glossaries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['glossaries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['glossaries']['post']>[1]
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
  const mutationDefaults = getPostV3ParentGlossariesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3ParentGlossaryEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/glossaryEntries', toValue(params), keyArgs] as const
}

export function getV3ParentGlossaryEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentGlossaryEntriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .glossaryEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentGlossaryEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentGlossaryEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentGlossaryEntriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .glossaryEntries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3ParentGlossaryEntriesMutationKey() {
  return ['v3', '/v3/{parent}/glossaryEntries', 'POST'] as const
}

export function getPostV3ParentGlossaryEntriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentGlossaryEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(toValue(params)).glossaryEntries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentGlossaryEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['glossaryEntries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['glossaryEntries']['post']>[1]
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
  const mutationDefaults = getPostV3ParentGlossaryEntriesMutationOptions<TError, TOnMutateResult>(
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

export function getV3ParentModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/models', toValue(params), keyArgs] as const
}

export function getV3ParentModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3ParentModelsMutationKey() {
  return ['v3', '/v3/{parent}/models', 'POST'] as const
}

export function getPostV3ParentModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['models']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(toValue(params)).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['models']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['models']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['models']['post']>[1]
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
  const mutationDefaults = getPostV3ParentModelsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3ParentSupportedLanguagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['supportedLanguages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/supportedLanguages', toValue(params), keyArgs] as const
}

export function getV3ParentSupportedLanguagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.v3>['supportedLanguages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ParentSupportedLanguagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3(toValue(params))
        .supportedLanguages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ParentSupportedLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['supportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['supportedLanguages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['supportedLanguages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['supportedLanguages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ParentSupportedLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['supportedLanguages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ParentSupportedLanguagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3(toValue(params))
          .supportedLanguages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
