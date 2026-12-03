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

export function getUserIdKey() {
  return ['{userId}'] as const
}

export function getUserIdDataSourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/dataSources', toValue(params), keyArgs] as const
}

export function getUserIdDataSourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdDataSourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).dataSources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdDataSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdDataSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdDataSourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).dataSources.get({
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

export function getPostUserIdDataSourcesMutationKey() {
  return ['{userId}', '/{userId}/dataSources', 'POST'] as const
}

export function getPostUserIdDataSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdDataSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).dataSources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdDataSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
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
  const mutationDefaults = getPostUserIdDataSourcesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserIdDataSourcesDataSourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
) {
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserIdDataSourcesDataSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdDataSourcesDataSourceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdDataSourcesDataSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdDataSourcesDataSourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdDataSourcesDataSourceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .dataSources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserIdDataSourcesDataSourceIdMutationKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', 'PUT'] as const
}

export function getPutUserIdDataSourcesDataSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserIdDataSourcesDataSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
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
  const mutationDefaults = getPutUserIdDataSourcesDataSourceIdMutationOptions<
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

export function getDeleteUserIdDataSourcesDataSourceIdMutationKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', 'DELETE'] as const
}

export function getDeleteUserIdDataSourcesDataSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdDataSourcesDataSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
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
  const mutationDefaults = getDeleteUserIdDataSourcesDataSourceIdMutationOptions<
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

export function getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/dataPointChanges',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserIdDataSourcesDataSourceIdDataPointChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .dataPointChanges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdDataSourcesDataSourceIdDataPointChanges<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserIdDataSourcesDataSourceIdDataPointChangesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .dataSources(toValue(params2))
          .dataPointChanges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .datasets(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserIdDataSourcesDataSourceIdDatasetsDatasetIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .dataSources(toValue(params2))
          .datasets(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey() {
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}',
    'DELETE',
  ] as const
}

export function getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .datasets(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['dataSources']>['datasets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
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
  const mutationDefaults = getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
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

export function getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}', 'PATCH'] as const
}

export function getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .dataSources(toValue(params2))
        .datasets(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['dataSources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['dataSources']>['datasets']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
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
  const mutationDefaults = getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdMutationOptions<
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

export function getPostUserIdDatasetAggregateMutationKey() {
  return ['{userId}', '/{userId}/dataset:aggregate', 'POST'] as const
}

export function getPostUserIdDatasetAggregateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdDatasetAggregateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))['dataset:aggregate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdDatasetAggregate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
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
  const mutationDefaults = getPostUserIdDatasetAggregateMutationOptions<TError, TOnMutateResult>(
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

export function getUserIdSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/sessions', toValue(params), keyArgs] as const
}

export function getUserIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdSessionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).sessions.get({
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

export function getPutUserIdSessionsSessionIdMutationKey() {
  return ['{userId}', '/{userId}/sessions/{sessionId}', 'PUT'] as const
}

export function getPutUserIdSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['sessions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .sessions(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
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
  const mutationDefaults = getPutUserIdSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteUserIdSessionsSessionIdMutationKey() {
  return ['{userId}', '/{userId}/sessions/{sessionId}', 'DELETE'] as const
}

export function getDeleteUserIdSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['sessions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .sessions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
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
  const mutationDefaults = getDeleteUserIdSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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
