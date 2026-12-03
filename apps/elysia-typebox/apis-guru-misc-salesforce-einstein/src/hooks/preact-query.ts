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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2ApiusageQueryKey() {
  return ['v2', '/v2/apiusage'] as const
}

export function getV2ApiusageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apiusage.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.apiusage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApiusageQueryKey>
  >({
    queryKey: getV2ApiusageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.apiusage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Apiusage<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apiusage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApiusageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.apiusage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ApiusageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Apiusage<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apiusage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApiusageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.apiusage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ApiusageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LanguageDatasetsQueryKey(
  options?: Parameters<typeof client.v2.language.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/datasets', keyArgs] as const
}

export function getV2LanguageDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.language.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.language.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageDatasetsQueryKey>
  >({
    queryKey: getV2LanguageDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.language.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.language.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LanguageDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LanguageDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.language.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.language.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LanguageDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2LanguageDatasetsUploadMutationKey() {
  return ['v2', '/v2/language/datasets/upload', 'POST'] as const
}

export function getPostV2LanguageDatasetsUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.datasets.upload.post>[0]
      options?: Parameters<typeof client.v2.language.datasets.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageDatasetsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.datasets.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageDatasetsUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.datasets.upload.post>[0]
          options?: Parameters<typeof client.v2.language.datasets.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageDatasetsUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LanguageDatasetsUploadSyncMutationKey() {
  return ['v2', '/v2/language/datasets/upload/sync', 'POST'] as const
}

export function getPostV2LanguageDatasetsUploadSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.datasets.upload.sync.post>[0]
      options?: Parameters<typeof client.v2.language.datasets.upload.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageDatasetsUploadSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.datasets.upload.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageDatasetsUploadSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.datasets.upload.sync.post>[0]
          options?: Parameters<typeof client.v2.language.datasets.upload.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageDatasetsUploadSyncMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LanguageDatasetsDatasetIdQueryKey(
  params: Parameters<typeof client.v2.language.datasets>[0],
) {
  return ['v2', '/v2/language/datasets/{datasetId}', params] as const
}

export function getV2LanguageDatasetsDatasetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageDatasetsDatasetIdQueryKey>
  >({
    queryKey: getV2LanguageDatasetsDatasetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2LanguageDatasetsDatasetIdMutationKey() {
  return ['v2', '/v2/language/datasets/{datasetId}', 'DELETE'] as const
}

export function getDeleteV2LanguageDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.language.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LanguageDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LanguageDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LanguageDatasetsDatasetIdMutationOptions<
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

export function getV2LanguageDatasetsDatasetIdExamplesQueryKey(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/datasets/{datasetId}/examples', params, keyArgs] as const
}

export function getV2LanguageDatasetsDatasetIdExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageDatasetsDatasetIdExamplesQueryKey>
  >({
    queryKey: getV2LanguageDatasetsDatasetIdExamplesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .datasets(params)
        .examples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageDatasetsDatasetIdExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsDatasetIdExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageDatasetsDatasetIdExamplesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageDatasetsDatasetIdExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsDatasetIdExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageDatasetsDatasetIdExamplesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LanguageDatasetsDatasetIdModelsQueryKey(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/datasets/{datasetId}/models', params, keyArgs] as const
}

export function getV2LanguageDatasetsDatasetIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageDatasetsDatasetIdModelsQueryKey>
  >({
    queryKey: getV2LanguageDatasetsDatasetIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .datasets(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageDatasetsDatasetIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsDatasetIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageDatasetsDatasetIdModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageDatasetsDatasetIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDatasetsDatasetIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageDatasetsDatasetIdModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2LanguageDatasetsDatasetIdUploadMutationKey() {
  return ['v2', '/v2/language/datasets/{datasetId}/upload', 'PUT'] as const
}

export function getPutV2LanguageDatasetsDatasetIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.language.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2LanguageDatasetsDatasetIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.datasets(params).upload.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2LanguageDatasetsDatasetIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2LanguageDatasetsDatasetIdUploadMutationOptions<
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

export function getV2LanguageDeletionIdQueryKey(
  params: Parameters<typeof client.v2.language.deletion>[0],
) {
  return ['v2', '/v2/language/deletion/{id}', params] as const
}

export function getV2LanguageDeletionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.deletion>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.deletion>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageDeletionIdQueryKey>
  >({
    queryKey: getV2LanguageDeletionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .deletion(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageDeletionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.deletion>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDeletionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.deletion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageDeletionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageDeletionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.deletion>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageDeletionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.deletion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageDeletionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LanguageExamplesQueryKey(
  options?: Parameters<typeof client.v2.language.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/examples', keyArgs] as const
}

export function getV2LanguageExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.language.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.examples.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.language.examples.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.examples.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageExamplesQueryKey>
  >({
    queryKey: getV2LanguageExamplesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.language.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.examples.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.examples.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.language.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LanguageExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LanguageExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.language.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.examples.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.examples.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.language.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LanguageExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2LanguageFeedbackMutationKey() {
  return ['v2', '/v2/language/feedback', 'POST'] as const
}

export function getPostV2LanguageFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.feedback.post>[0]
      options?: Parameters<typeof client.v2.language.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.feedback.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.feedback.post>[0]
          options?: Parameters<typeof client.v2.language.feedback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LanguageIntentMutationKey() {
  return ['v2', '/v2/language/intent', 'POST'] as const
}

export function getPostV2LanguageIntentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.intent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.intent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.intent.post>[0]
      options?: Parameters<typeof client.v2.language.intent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageIntent<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.intent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.intent.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.intent.post>[0]
          options?: Parameters<typeof client.v2.language.intent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageIntentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LanguageModelsModelIdQueryKey(
  params: Parameters<typeof client.v2.language.models>[0],
) {
  return ['v2', '/v2/language/models/{modelId}', params] as const
}

export function getV2LanguageModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageModelsModelIdQueryKey>
  >({
    queryKey: getV2LanguageModelsModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2LanguageModelsModelIdMutationKey() {
  return ['v2', '/v2/language/models/{modelId}', 'DELETE'] as const
}

export function getDeleteV2LanguageModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.language.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LanguageModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LanguageModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LanguageModelsModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2LanguageModelsModelIdLcQueryKey(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/models/{modelId}/lc', params, keyArgs] as const
}

export function getV2LanguageModelsModelIdLcQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageModelsModelIdLcQueryKey>
  >({
    queryKey: getV2LanguageModelsModelIdLcQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .models(params)
        .lc.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageModelsModelIdLc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageModelsModelIdLcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageModelsModelIdLcQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageModelsModelIdLc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageModelsModelIdLcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageModelsModelIdLcQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2LanguageRetrainMutationKey() {
  return ['v2', '/v2/language/retrain', 'POST'] as const
}

export function getPostV2LanguageRetrainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.retrain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.retrain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.retrain.post>[0]
      options?: Parameters<typeof client.v2.language.retrain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageRetrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.retrain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageRetrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.retrain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.retrain.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.retrain.post>[0]
          options?: Parameters<typeof client.v2.language.retrain.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageRetrainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LanguageSentimentMutationKey() {
  return ['v2', '/v2/language/sentiment', 'POST'] as const
}

export function getPostV2LanguageSentimentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.sentiment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.sentiment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.sentiment.post>[0]
      options?: Parameters<typeof client.v2.language.sentiment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageSentimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.sentiment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageSentiment<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.sentiment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.language.sentiment.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.sentiment.post>[0]
          options?: Parameters<typeof client.v2.language.sentiment.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageSentimentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LanguageTrainMutationKey() {
  return ['v2', '/v2/language/train', 'POST'] as const
}

export function getPostV2LanguageTrainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.train.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.language.train.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.language.train.post>[0]
      options?: Parameters<typeof client.v2.language.train.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LanguageTrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.language.train.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LanguageTrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.train.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.language.train.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.language.train.post>[0]
          options?: Parameters<typeof client.v2.language.train.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LanguageTrainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LanguageTrainModelIdQueryKey(
  params: Parameters<typeof client.v2.language.train>[0],
) {
  return ['v2', '/v2/language/train/{modelId}', params] as const
}

export function getV2LanguageTrainModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.train>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.train>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguageTrainModelIdQueryKey>
  >({
    queryKey: getV2LanguageTrainModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.language
        .train(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LanguageTrainModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.train>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageTrainModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.train>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LanguageTrainModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LanguageTrainModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.train>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguageTrainModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.language.train>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LanguageTrainModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2Oauth2TokenMutationKey() {
  return ['v2', '/v2/oauth2/token', 'POST'] as const
}

export function getPostV2Oauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.oauth2.token.post>[0]
      options?: Parameters<typeof client.v2.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2Oauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Oauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.oauth2.token.post>[0]
          options?: Parameters<typeof client.v2.oauth2.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2Oauth2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2Oauth2TokensTokenMutationKey() {
  return ['v2', '/v2/oauth2/tokens/{token}', 'DELETE'] as const
}

export function getDeleteV2Oauth2TokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.oauth2.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2Oauth2TokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.oauth2.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Oauth2TokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.oauth2.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2Oauth2TokensTokenMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2VisionBulkfeedbackMutationKey() {
  return ['v2', '/v2/vision/bulkfeedback', 'PUT'] as const
}

export function getPutV2VisionBulkfeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.bulkfeedback.put>[0]
      options?: Parameters<typeof client.v2.vision.bulkfeedback.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2VisionBulkfeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.bulkfeedback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2VisionBulkfeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.bulkfeedback.put>[0]
          options?: Parameters<typeof client.v2.vision.bulkfeedback.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2VisionBulkfeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VisionDatasetsQueryKey(
  options?: Parameters<typeof client.v2.vision.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/datasets', keyArgs] as const
}

export function getV2VisionDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.vision.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.vision.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionDatasetsQueryKey>
  >({
    queryKey: getV2VisionDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.vision.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vision.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VisionDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VisionDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.vision.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vision.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VisionDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2VisionDatasetsMutationKey() {
  return ['v2', '/v2/vision/datasets', 'POST'] as const
}

export function getPostV2VisionDatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.datasets.post>[0]
      options?: Parameters<typeof client.v2.vision.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.vision.datasets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.datasets.post>[0]
          options?: Parameters<typeof client.v2.vision.datasets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionDatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2VisionDatasetsUploadMutationKey() {
  return ['v2', '/v2/vision/datasets/upload', 'POST'] as const
}

export function getPostV2VisionDatasetsUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.datasets.upload.post>[0]
      options?: Parameters<typeof client.v2.vision.datasets.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionDatasetsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.datasets.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionDatasetsUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.datasets.upload.post>[0]
          options?: Parameters<typeof client.v2.vision.datasets.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionDatasetsUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2VisionDatasetsUploadSyncMutationKey() {
  return ['v2', '/v2/vision/datasets/upload/sync', 'POST'] as const
}

export function getPostV2VisionDatasetsUploadSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[0]
      options?: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionDatasetsUploadSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.datasets.upload.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionDatasetsUploadSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[0]
          options?: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionDatasetsUploadSyncMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VisionDatasetsDatasetIdQueryKey(
  params: Parameters<typeof client.v2.vision.datasets>[0],
) {
  return ['v2', '/v2/vision/datasets/{datasetId}', params] as const
}

export function getV2VisionDatasetsDatasetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionDatasetsDatasetIdQueryKey>
  >({
    queryKey: getV2VisionDatasetsDatasetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VisionDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VisionDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VisionDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2VisionDatasetsDatasetIdMutationKey() {
  return ['v2', '/v2/vision/datasets/{datasetId}', 'DELETE'] as const
}

export function getDeleteV2VisionDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.vision.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2VisionDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2VisionDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2VisionDatasetsDatasetIdMutationOptions<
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

export function getV2VisionDatasetsDatasetIdExamplesQueryKey(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/datasets/{datasetId}/examples', params, keyArgs] as const
}

export function getV2VisionDatasetsDatasetIdExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionDatasetsDatasetIdExamplesQueryKey>
  >({
    queryKey: getV2VisionDatasetsDatasetIdExamplesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .datasets(params)
        .examples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionDatasetsDatasetIdExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsDatasetIdExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VisionDatasetsDatasetIdExamplesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VisionDatasetsDatasetIdExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsDatasetIdExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VisionDatasetsDatasetIdExamplesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2VisionDatasetsDatasetIdExamplesMutationKey() {
  return ['v2', '/v2/vision/datasets/{datasetId}/examples', 'POST'] as const
}

export function getPostV2VisionDatasetsDatasetIdExamplesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.vision.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionDatasetsDatasetIdExamplesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.datasets(params).examples.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionDatasetsDatasetIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionDatasetsDatasetIdExamplesMutationOptions<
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

export function getV2VisionDatasetsDatasetIdModelsQueryKey(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/datasets/{datasetId}/models', params, keyArgs] as const
}

export function getV2VisionDatasetsDatasetIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionDatasetsDatasetIdModelsQueryKey>
  >({
    queryKey: getV2VisionDatasetsDatasetIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .datasets(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionDatasetsDatasetIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsDatasetIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VisionDatasetsDatasetIdModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VisionDatasetsDatasetIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDatasetsDatasetIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VisionDatasetsDatasetIdModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2VisionDatasetsDatasetIdUploadMutationKey() {
  return ['v2', '/v2/vision/datasets/{datasetId}/upload', 'PUT'] as const
}

export function getPutV2VisionDatasetsDatasetIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.vision.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2VisionDatasetsDatasetIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.datasets(params).upload.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2VisionDatasetsDatasetIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2VisionDatasetsDatasetIdUploadMutationOptions<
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

export function getV2VisionDeletionIdQueryKey(
  params: Parameters<typeof client.v2.vision.deletion>[0],
) {
  return ['v2', '/v2/vision/deletion/{id}', params] as const
}

export function getV2VisionDeletionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.deletion>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.deletion>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionDeletionIdQueryKey>
  >({
    queryKey: getV2VisionDeletionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .deletion(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionDeletionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.deletion>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDeletionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.deletion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VisionDeletionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VisionDeletionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.deletion>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionDeletionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.deletion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VisionDeletionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2VisionDetectMutationKey() {
  return ['v2', '/v2/vision/detect', 'POST'] as const
}

export function getPostV2VisionDetectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.detect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.detect.post>[0]
      options?: Parameters<typeof client.v2.vision.detect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionDetectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.detect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.detect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.detect.post>[0]
          options?: Parameters<typeof client.v2.vision.detect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionDetectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VisionExamplesQueryKey(
  options?: Parameters<typeof client.v2.vision.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/examples', keyArgs] as const
}

export function getV2VisionExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.vision.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.examples.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.vision.examples.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionExamplesQueryKey>
  >({
    queryKey: getV2VisionExamplesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.vision.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.examples.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vision.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VisionExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VisionExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.vision.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.examples.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vision.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VisionExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2VisionFeedbackMutationKey() {
  return ['v2', '/v2/vision/feedback', 'POST'] as const
}

export function getPostV2VisionFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.feedback.post>[0]
      options?: Parameters<typeof client.v2.vision.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.vision.feedback.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.feedback.post>[0]
          options?: Parameters<typeof client.v2.vision.feedback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VisionModelsModelIdQueryKey(
  params: Parameters<typeof client.v2.vision.models>[0],
) {
  return ['v2', '/v2/vision/models/{modelId}', params] as const
}

export function getV2VisionModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionModelsModelIdQueryKey>
  >({
    queryKey: getV2VisionModelsModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VisionModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VisionModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VisionModelsModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2VisionModelsModelIdMutationKey() {
  return ['v2', '/v2/vision/models/{modelId}', 'DELETE'] as const
}

export function getDeleteV2VisionModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.vision.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2VisionModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2VisionModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2VisionModelsModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2VisionModelsModelIdLcQueryKey(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/models/{modelId}/lc', params, keyArgs] as const
}

export function getV2VisionModelsModelIdLcQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionModelsModelIdLcQueryKey>
  >({
    queryKey: getV2VisionModelsModelIdLcQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .models(params)
        .lc.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionModelsModelIdLc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionModelsModelIdLcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VisionModelsModelIdLcQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VisionModelsModelIdLc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionModelsModelIdLcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VisionModelsModelIdLcQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2VisionOcrMutationKey() {
  return ['v2', '/v2/vision/ocr', 'POST'] as const
}

export function getPostV2VisionOcrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.ocr.post>[0]
      options?: Parameters<typeof client.v2.vision.ocr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionOcrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.ocr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionOcr<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.ocr.post>[0]
          options?: Parameters<typeof client.v2.vision.ocr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionOcrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2VisionPredictMutationKey() {
  return ['v2', '/v2/vision/predict', 'POST'] as const
}

export function getPostV2VisionPredictMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.predict.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.predict.post>[0]
      options?: Parameters<typeof client.v2.vision.predict.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionPredictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.predict.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionPredict<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.predict.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.predict.post>[0]
          options?: Parameters<typeof client.v2.vision.predict.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionPredictMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2VisionRetrainMutationKey() {
  return ['v2', '/v2/vision/retrain', 'POST'] as const
}

export function getPostV2VisionRetrainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.retrain.post>[0]
      options?: Parameters<typeof client.v2.vision.retrain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionRetrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.retrain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionRetrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.retrain.post>[0]
          options?: Parameters<typeof client.v2.vision.retrain.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionRetrainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2VisionTrainMutationKey() {
  return ['v2', '/v2/vision/train', 'POST'] as const
}

export function getPostV2VisionTrainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.train.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vision.train.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vision.train.post>[0]
      options?: Parameters<typeof client.v2.vision.train.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VisionTrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vision.train.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VisionTrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.train.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vision.train.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vision.train.post>[0]
          options?: Parameters<typeof client.v2.vision.train.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VisionTrainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VisionTrainModelIdQueryKey(
  params: Parameters<typeof client.v2.vision.train>[0],
) {
  return ['v2', '/v2/vision/train/{modelId}', params] as const
}

export function getV2VisionTrainModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.train>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.train>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VisionTrainModelIdQueryKey>
  >({
    queryKey: getV2VisionTrainModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vision
        .train(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VisionTrainModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.train>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionTrainModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.train>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VisionTrainModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VisionTrainModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.train>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VisionTrainModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vision.train>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VisionTrainModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
