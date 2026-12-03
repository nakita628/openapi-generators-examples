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

export function getApiKey() {
  return ['api'] as const
}

export function getApiAiEmbeddingIndexStatusQueryKey() {
  return ['api', '/api/ai/embeddingIndexStatus'] as const
}

export function getApiAiEmbeddingIndexStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.ai.embeddingIndexStatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAiEmbeddingIndexStatusQueryKey>
  >({
    queryKey: getApiAiEmbeddingIndexStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ai.embeddingIndexStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAiEmbeddingIndexStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAiEmbeddingIndexStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ai.embeddingIndexStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAiEmbeddingIndexStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAiEmbeddingIndexStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ai.embeddingIndexStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAiEmbeddingIndexStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ai.embeddingIndexStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAiEmbeddingIndexStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAiProviderTypesQueryKey() {
  return ['api', '/api/ai/providerTypes'] as const
}

export function getApiAiProviderTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ai.providerTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAiProviderTypesQueryKey>
  >({
    queryKey: getApiAiProviderTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ai.providerTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAiProviderTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAiProviderTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ai.providerTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAiProviderTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAiProviderTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.ai.providerTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAiProviderTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ai.providerTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAiProviderTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAiProvidersProviderIdModelsQueryKey(
  params: Parameters<typeof client.api.ai.providers>[0],
) {
  return ['api', '/api/ai/providers/{providerId}/models', params] as const
}

export function getApiAiProvidersProviderIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ai.providers>[0],
  options?: Parameters<ReturnType<typeof client.api.ai.providers>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAiProvidersProviderIdModelsQueryKey>
  >({
    queryKey: getApiAiProvidersProviderIdModelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ai
        .providers(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAiProvidersProviderIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ai.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAiProvidersProviderIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ai.providers>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAiProvidersProviderIdModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAiProvidersProviderIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ai.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ai.providers>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAiProvidersProviderIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ai.providers>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAiProvidersProviderIdModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiAiSuggestTagsMutationKey() {
  return ['api', '/api/ai:suggestTags', 'POST'] as const
}

export function getPostApiAiSuggestTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ai:suggestTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ai:suggestTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['ai:suggestTags']['post']>[0]
      options?: Parameters<(typeof client.api)['ai:suggestTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAiSuggestTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ai:suggestTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAiSuggestTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ai:suggestTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['ai:suggestTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['ai:suggestTags']['post']>[0]
          options?: Parameters<(typeof client.api)['ai:suggestTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAiSuggestTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAiTranscribeMutationKey() {
  return ['api', '/api/ai:transcribe', 'POST'] as const
}

export function getPostApiAiTranscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ai:transcribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ai:transcribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['ai:transcribe']['post']>[0]
      options?: Parameters<(typeof client.api)['ai:transcribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAiTranscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ai:transcribe'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAiTranscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ai:transcribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['ai:transcribe']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['ai:transcribe']['post']>[0]
          options?: Parameters<(typeof client.api)['ai:transcribe']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAiTranscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAttachmentsQueryKey(
  options?: Parameters<typeof client.api.attachments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/attachments', keyArgs] as const
}

export function getApiAttachmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.attachments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.attachments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.attachments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAttachmentsQueryKey>
  >({
    queryKey: getApiAttachmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.attachments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.api.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.attachments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.api.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.attachments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAttachmentsMutationKey() {
  return ['api', '/api/attachments', 'POST'] as const
}

export function getPostApiAttachmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.attachments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.attachments.post>[0]
      options?: Parameters<typeof client.api.attachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.attachments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.attachments.post>[0]
          options?: Parameters<typeof client.api.attachments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAttachmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAttachmentsAttachmentQueryKey(
  params: Parameters<typeof client.api.attachments>[0],
) {
  return ['api', '/api/attachments/{attachment}', params] as const
}

export function getApiAttachmentsAttachmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.attachments>[0],
  options?: Parameters<ReturnType<typeof client.api.attachments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAttachmentsAttachmentQueryKey>
  >({
    queryKey: getApiAttachmentsAttachmentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .attachments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAttachmentsAttachment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.attachments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAttachmentsAttachmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAttachmentsAttachmentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAttachmentsAttachment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.attachments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAttachmentsAttachmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAttachmentsAttachmentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiAttachmentsAttachmentMutationKey() {
  return ['api', '/api/attachments/{attachment}', 'DELETE'] as const
}

export function getDeleteApiAttachmentsAttachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAttachmentsAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.attachments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAttachmentsAttachment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.attachments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.attachments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.attachments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.attachments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAttachmentsAttachmentMutationOptions<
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

export function getPatchApiAttachmentsAttachmentMutationKey() {
  return ['api', '/api/attachments/{attachment}', 'PATCH'] as const
}

export function getPatchApiAttachmentsAttachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.attachments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.attachments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.attachments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAttachmentsAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.attachments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAttachmentsAttachment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.attachments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.attachments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.attachments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.attachments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.attachments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiAttachmentsAttachmentMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiAttachmentsBatchDeleteMutationKey() {
  return ['api', '/api/attachments:batchDelete', 'POST'] as const
}

export function getPostApiAttachmentsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['attachments:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['attachments:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['attachments:batchDelete']['post']>[0]
      options?: Parameters<(typeof client.api)['attachments:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAttachmentsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['attachments:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAttachmentsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['attachments:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['attachments:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['attachments:batchDelete']['post']>[0]
          options?: Parameters<(typeof client.api)['attachments:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAttachmentsBatchDeleteMutationOptions<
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

export function getPostApiAttachmentsUploadMutationKey() {
  return ['api', '/api/attachments:upload', 'POST'] as const
}

export function getPostApiAttachmentsUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['attachments:upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['attachments:upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['attachments:upload']['post']>[0]
      options?: Parameters<(typeof client.api)['attachments:upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAttachmentsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['attachments:upload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAttachmentsUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['attachments:upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['attachments:upload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['attachments:upload']['post']>[0]
          options?: Parameters<(typeof client.api)['attachments:upload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAttachmentsUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthMeQueryKey() {
  return ['api', '/api/auth/me'] as const
}

export function getApiAuthMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthMeQueryKey>
  >({
    queryKey: getApiAuthMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAuthMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAuthRefreshMutationKey() {
  return ['api', '/api/auth/refresh', 'POST'] as const
}

export function getPostApiAuthRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.refresh.post>[0]
      options?: Parameters<typeof client.api.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.refresh.post>[0]
          options?: Parameters<typeof client.api.auth.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthSigninMutationKey() {
  return ['api', '/api/auth/signin', 'POST'] as const
}

export function getPostApiAuthSigninMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.signin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.signin.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.signin.post>[0]
      options?: Parameters<typeof client.api.auth.signin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthSigninMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.signin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthSignin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.signin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.signin.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.signin.post>[0]
          options?: Parameters<typeof client.api.auth.signin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthSigninMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthSignoutMutationKey() {
  return ['api', '/api/auth/signout', 'POST'] as const
}

export function getPostApiAuthSignoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.signout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.signout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.auth.signout.post>[0]
      options?: Parameters<typeof client.api.auth.signout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthSignoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.signout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthSignout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.signout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.signout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.auth.signout.post>[0]
          options?: Parameters<typeof client.api.auth.signout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthSignoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentityProvidersQueryKey() {
  return ['api', '/api/identity-providers'] as const
}

export function getApiIdentityProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['identity-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProvidersQueryKey>
  >({
    queryKey: getApiIdentityProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIdentityProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIdentityProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIdentityProvidersMutationKey() {
  return ['api', '/api/identity-providers', 'POST'] as const
}

export function getPostApiIdentityProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-providers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-providers']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-providers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-providers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-providers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-providers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-providers']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-providers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentityProvidersIdentityProviderQueryKey(
  params: Parameters<(typeof client.api)['identity-providers']>[0],
) {
  return ['api', '/api/identity-providers/{identity-provider}', params] as const
}

export function getApiIdentityProvidersIdentityProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-providers']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProvidersIdentityProviderQueryKey>
  >({
    queryKey: getApiIdentityProvidersIdentityProviderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-providers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProvidersIdentityProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-providers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProvidersIdentityProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIdentityProvidersIdentityProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIdentityProvidersIdentityProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-providers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProvidersIdentityProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIdentityProvidersIdentityProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiIdentityProvidersIdentityProviderMutationKey() {
  return ['api', '/api/identity-providers/{identity-provider}', 'DELETE'] as const
}

export function getDeleteApiIdentityProvidersIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['identity-providers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIdentityProvidersIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-providers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiIdentityProvidersIdentityProvider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['identity-providers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiIdentityProvidersIdentityProviderMutationOptions<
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

export function getPatchApiIdentityProvidersIdentityProviderMutationKey() {
  return ['api', '/api/identity-providers/{identity-provider}', 'PATCH'] as const
}

export function getPatchApiIdentityProvidersIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['identity-providers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['identity-providers']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIdentityProvidersIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-providers'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIdentityProvidersIdentityProvider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['identity-providers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-providers']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['identity-providers']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['identity-providers']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIdentityProvidersIdentityProviderMutationOptions<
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

export function getApiInstanceConfigurationQueryKey() {
  return ['api', '/api/instance/configuration'] as const
}

export function getApiInstanceConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.instance.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.instance.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.instance.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInstanceConfigurationQueryKey>
  >({
    queryKey: getApiInstanceConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.instance.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInstanceConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.instance.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.instance.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInstanceConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInstanceConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.instance.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.instance.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInstanceConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiInstanceProfileQueryKey() {
  return ['api', '/api/instance/profile'] as const
}

export function getApiInstanceProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.instance.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.instance.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInstanceProfileQueryKey>
  >({
    queryKey: getApiInstanceProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.instance.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.instance.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInstanceProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.instance.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInstanceProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInstanceSettingsNotificationTestEmailMutationKey() {
  return ['api', '/api/instance/settings/notification:testEmail', 'POST'] as const
}

export function getPostApiInstanceSettingsNotificationTestEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.instance.settings)['notification:testEmail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.instance.settings)['notification:testEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.instance.settings)['notification:testEmail']['post']>[0]
      options?: Parameters<
        (typeof client.api.instance.settings)['notification:testEmail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInstanceSettingsNotificationTestEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.instance.settings['notification:testEmail'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInstanceSettingsNotificationTestEmail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.instance.settings)['notification:testEmail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.instance.settings)['notification:testEmail']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.instance.settings)['notification:testEmail']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.instance.settings)['notification:testEmail']['post']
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
  const mutationDefaults = getPostApiInstanceSettingsNotificationTestEmailMutationOptions<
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

export function getPostApiInstanceSettingsBatchGetMutationKey() {
  return ['api', '/api/instance/settings:batchGet', 'POST'] as const
}

export function getPostApiInstanceSettingsBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.instance)['settings:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.instance)['settings:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.instance)['settings:batchGet']['post']>[0]
      options?: Parameters<(typeof client.api.instance)['settings:batchGet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInstanceSettingsBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.instance['settings:batchGet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInstanceSettingsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.instance)['settings:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.instance)['settings:batchGet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.instance)['settings:batchGet']['post']>[0]
          options?: Parameters<(typeof client.api.instance)['settings:batchGet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInstanceSettingsBatchGetMutationOptions<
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

export function getApiInstanceStatsQueryKey() {
  return ['api', '/api/instance/stats'] as const
}

export function getApiInstanceStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.instance.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.instance.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInstanceStatsQueryKey>
  >({
    queryKey: getApiInstanceStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.instance.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInstanceStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.instance.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInstanceStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInstanceStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.instance.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.instance.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.instance.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.instance.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInstanceStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiInstanceInstanceQueryKey(params: Parameters<typeof client.api.instance>[0]) {
  return ['api', '/api/instance/{instance}/*', params] as const
}

export function getApiInstanceInstanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.instance>[0],
  options?: Parameters<ReturnType<typeof client.api.instance>['*']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInstanceInstanceQueryKey>
  >({
    queryKey: getApiInstanceInstanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .instance(params)
        ['*'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInstanceInstance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.instance>['*']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiInstanceInstanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiInstanceInstance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInstanceInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.instance>['*']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiInstanceInstanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiInstanceInstanceMutationKey() {
  return ['api', '/api/instance/{instance}/*', 'PATCH'] as const
}

export function getPatchApiInstanceInstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.instance>['*']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.instance>['*']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiInstanceInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.instance(params)['*'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiInstanceInstance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.instance>['*']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.instance>['*']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.instance>['*']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiInstanceInstanceMutationOptions<TError, TOnMutateResult>(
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

export function getApiMemosQueryKey(options?: Parameters<typeof client.api.memos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memos', keyArgs] as const
}

export function getApiMemosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.memos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memos.get>>['error'], null>,
>(options?: Parameters<typeof client.api.memos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.memos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosQueryKey>
  >({
    queryKey: getApiMemosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.memos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemos<
  TData = Extract<Awaited<ReturnType<typeof client.api.memos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.memos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.memos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMemosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMemos<
  TData = Extract<Awaited<ReturnType<typeof client.api.memos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.memos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.memos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMemosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiMemosMutationKey() {
  return ['api', '/api/memos', 'POST'] as const
}

export function getPostApiMemosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.memos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.memos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.memos.post>[0]
      options?: Parameters<typeof client.api.memos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMemosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMemos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.memos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.memos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.memos.post>[0]
          options?: Parameters<typeof client.api.memos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMemosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMemosLinkMetadataQueryKey(
  options?: Parameters<(typeof client.api.memos)['-']['linkMetadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memos/-/linkMetadata', keyArgs] as const
}

export function getApiMemosLinkMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.memos)['-']['linkMetadata']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosLinkMetadataQueryKey>
  >({
    queryKey: getApiMemosLinkMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.memos['-'].linkMetadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosLinkMetadata<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosLinkMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.memos)['-']['linkMetadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMemosLinkMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMemosLinkMetadata<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosLinkMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.memos)['-']['linkMetadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMemosLinkMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiMemosLinkMetadataBatchGetMutationKey() {
  return ['api', '/api/memos/-/linkMetadata:batchGet', 'POST'] as const
}

export function getPostApiMemosLinkMetadataBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>[0]
      options?: Parameters<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMemosLinkMetadataBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos['-']['linkMetadata:batchGet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMemosLinkMetadataBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>[0]
          options?: Parameters<(typeof client.api.memos)['-']['linkMetadata:batchGet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMemosLinkMetadataBatchGetMutationOptions<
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

export function getApiMemosMemoQueryKey(params: Parameters<typeof client.api.memos>[0]) {
  return ['api', '/api/memos/{memo}', params] as const
}

export function getApiMemosMemoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosMemoQueryKey>
  >({
    queryKey: getApiMemosMemoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosMemo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMemosMemoQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMemosMemo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMemosMemoQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiMemosMemoMutationKey() {
  return ['api', '/api/memos/{memo}', 'DELETE'] as const
}

export function getDeleteApiMemosMemoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.memos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.memos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMemosMemoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMemosMemo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.memos>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.memos>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiMemosMemoMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiMemosMemoMutationKey() {
  return ['api', '/api/memos/{memo}', 'PATCH'] as const
}

export function getPatchApiMemosMemoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memos>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.memos>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMemosMemoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMemosMemo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.memos>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.memos>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMemosMemoMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMemosMemoAttachmentsQueryKey(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memos/{memo}/attachments', params, keyArgs] as const
}

export function getApiMemosMemoAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosMemoAttachmentsQueryKey>
  >({
    queryKey: getApiMemosMemoAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memos(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosMemoAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMemosMemoAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMemosMemoAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMemosMemoAttachmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiMemosMemoAttachmentsMutationKey() {
  return ['api', '/api/memos/{memo}/attachments', 'PATCH'] as const
}

export function getPatchApiMemosMemoAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memos>['attachments']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.memos>['attachments']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMemosMemoAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).attachments.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMemosMemoAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['attachments']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.memos>['attachments']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.memos>['attachments']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMemosMemoAttachmentsMutationOptions<TError, TOnMutateResult>(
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

export function getApiMemosMemoReactionsQueryKey(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['reactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memos/{memo}/reactions', params, keyArgs] as const
}

export function getApiMemosMemoReactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['reactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosMemoReactionsQueryKey>
  >({
    queryKey: getApiMemosMemoReactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memos(params)
        .reactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosMemoReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['reactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMemosMemoReactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMemosMemoReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['reactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMemosMemoReactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiMemosMemoReactionsMutationKey() {
  return ['api', '/api/memos/{memo}/reactions', 'POST'] as const
}

export function getPostApiMemosMemoReactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memos>['reactions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.memos>['reactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMemosMemoReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMemosMemoReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['reactions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.memos>['reactions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.memos>['reactions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMemosMemoReactionsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiMemosMemoReactionsReactionMutationKey() {
  return ['api', '/api/memos/{memo}/reactions/{reaction}', 'DELETE'] as const
}

export function getDeleteApiMemosMemoReactionsReactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  params2: Parameters<ReturnType<typeof client.api.memos>['reactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMemosMemoReactionsReactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .memos(params)
        .reactions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMemosMemoReactionsReaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  params2: Parameters<ReturnType<typeof client.api.memos>['reactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.memos>['reactions']>['delete']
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
  const mutationDefaults = getDeleteApiMemosMemoReactionsReactionMutationOptions<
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

export function getApiMemosMemoRelationsQueryKey(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['relations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memos/{memo}/relations', params, keyArgs] as const
}

export function getApiMemosMemoRelationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['relations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosMemoRelationsQueryKey>
  >({
    queryKey: getApiMemosMemoRelationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memos(params)
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosMemoRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoRelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['relations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMemosMemoRelationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMemosMemoRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoRelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['relations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMemosMemoRelationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiMemosMemoRelationsMutationKey() {
  return ['api', '/api/memos/{memo}/relations', 'PATCH'] as const
}

export function getPatchApiMemosMemoRelationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memos>['relations']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.memos>['relations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMemosMemoRelationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).relations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMemosMemoRelations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['relations']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.memos>['relations']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.memos>['relations']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMemosMemoRelationsMutationOptions<TError, TOnMutateResult>(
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

export function getApiMemosMemoSharesQueryKey(params: Parameters<typeof client.api.memos>[0]) {
  return ['api', '/api/memos/{memo}/shares', params] as const
}

export function getApiMemosMemoSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: Parameters<ReturnType<typeof client.api.memos>['shares']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosMemoSharesQueryKey>
  >({
    queryKey: getApiMemosMemoSharesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memos(params)
        .shares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosMemoShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMemosMemoSharesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMemosMemoShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosMemoSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memos>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMemosMemoSharesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiMemosMemoSharesMutationKey() {
  return ['api', '/api/memos/{memo}/shares', 'POST'] as const
}

export function getPostApiMemosMemoSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memos>['shares']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.memos>['shares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMemosMemoSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMemosMemoShares<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memos>['shares']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.memos>['shares']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.memos>['shares']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMemosMemoSharesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiMemosMemoSharesShareMutationKey() {
  return ['api', '/api/memos/{memo}/shares/{share}', 'DELETE'] as const
}

export function getDeleteApiMemosMemoSharesShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  params2: Parameters<ReturnType<typeof client.api.memos>['shares']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMemosMemoSharesShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memos(params).shares(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMemosMemoSharesShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memos>[0],
  params2: Parameters<ReturnType<typeof client.api.memos>['shares']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.memos>['shares']>['delete']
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
  const mutationDefaults = getDeleteApiMemosMemoSharesShareMutationOptions<TError, TOnMutateResult>(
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

export function getApiMemosSemanticSearchQueryKey(
  options?: Parameters<(typeof client.api)['memos:semanticSearch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memos:semanticSearch', keyArgs] as const
}

export function getApiMemosSemanticSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['memos:semanticSearch']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMemosSemanticSearchQueryKey>
  >({
    queryKey: getApiMemosSemanticSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['memos:semanticSearch'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemosSemanticSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosSemanticSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['memos:semanticSearch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMemosSemanticSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMemosSemanticSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['memos:semanticSearch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMemosSemanticSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['memos:semanticSearch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMemosSemanticSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSharesShareTokenMemoQueryKey(
  params: Parameters<typeof client.api.shares>[0],
) {
  return ['api', '/api/shares/{shareToken}/memo', params] as const
}

export function getApiSharesShareTokenMemoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.shares>[0],
  options?: Parameters<ReturnType<typeof client.api.shares>['memo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSharesShareTokenMemoQueryKey>
  >({
    queryKey: getApiSharesShareTokenMemoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .shares(params)
        .memo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSharesShareTokenMemo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.shares>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSharesShareTokenMemoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.shares>['memo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSharesShareTokenMemoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSharesShareTokenMemo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.shares>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.shares>['memo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSharesShareTokenMemoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.shares>['memo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSharesShareTokenMemoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSpacesQueryKey(options?: Parameters<typeof client.api.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/spaces', keyArgs] as const
}

export function getApiSpacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spaces.get>>['error'], null>,
>(options?: Parameters<typeof client.api.spaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.spaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpacesQueryKey>
  >({
    queryKey: getApiSpacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpaces<
  TData = Extract<Awaited<ReturnType<typeof client.api.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.spaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.spaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSpacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSpaces<
  TData = Extract<Awaited<ReturnType<typeof client.api.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.spaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.spaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSpacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSpacesMutationKey() {
  return ['api', '/api/spaces', 'POST'] as const
}

export function getPostApiSpacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.spaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.spaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.spaces.post>[0]
      options?: Parameters<typeof client.api.spaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSpacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.spaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.spaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.spaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.spaces.post>[0]
          options?: Parameters<typeof client.api.spaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSpacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSpacesSpaceQueryKey(params: Parameters<typeof client.api.spaces>[0]) {
  return ['api', '/api/spaces/{space}', params] as const
}

export function getApiSpacesSpaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: Parameters<ReturnType<typeof client.api.spaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpacesSpaceQueryKey>
  >({
    queryKey: getApiSpacesSpaceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .spaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpacesSpace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSpacesSpaceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSpacesSpace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSpacesSpaceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiSpacesSpaceMutationKey() {
  return ['api', '/api/spaces/{space}', 'DELETE'] as const
}

export function getDeleteApiSpacesSpaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.spaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.spaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSpacesSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.spaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSpacesSpace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.spaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.spaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSpacesSpaceMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiSpacesSpaceMutationKey() {
  return ['api', '/api/spaces/{space}', 'PATCH'] as const
}

export function getPatchApiSpacesSpaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.spaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.spaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSpacesSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.spaces(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSpacesSpace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.spaces>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.spaces>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiSpacesSpaceMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSpacesSpaceInvitationsQueryKey(
  params: Parameters<typeof client.api.spaces>[0],
  options?: Parameters<ReturnType<typeof client.api.spaces>['invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/spaces/{space}/invitations', params, keyArgs] as const
}

export function getApiSpacesSpaceInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: Parameters<ReturnType<typeof client.api.spaces>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpacesSpaceInvitationsQueryKey>
  >({
    queryKey: getApiSpacesSpaceInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .spaces(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpacesSpaceInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spaces>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSpacesSpaceInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSpacesSpaceInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spaces>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSpacesSpaceInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiSpacesSpaceInvitationsMutationKey() {
  return ['api', '/api/spaces/{space}/invitations', 'POST'] as const
}

export function getPostApiSpacesSpaceInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.spaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.spaces>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.spaces>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSpacesSpaceInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.spaces(params).invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSpacesSpaceInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['invitations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.spaces>['invitations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.spaces>['invitations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSpacesSpaceInvitationsMutationOptions<TError, TOnMutateResult>(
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

export function getApiSpacesSpaceInvitationsInvitationQueryKey(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['invitations']>[0],
) {
  return ['api', '/api/spaces/{space}/invitations/{invitation}', params, params2] as const
}

export function getApiSpacesSpaceInvitationsInvitationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['invitations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpacesSpaceInvitationsInvitationQueryKey>
  >({
    queryKey: getApiSpacesSpaceInvitationsInvitationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .spaces(params)
        .invitations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpacesSpaceInvitationsInvitation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['invitations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceInvitationsInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSpacesSpaceInvitationsInvitationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSpacesSpaceInvitationsInvitation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['invitations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceInvitationsInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSpacesSpaceInvitationsInvitationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiSpacesSpaceInvitationsInvitationMutationKey() {
  return ['api', '/api/spaces/{space}/invitations/{invitation}', 'DELETE'] as const
}

export function getDeleteApiSpacesSpaceInvitationsInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['invitations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSpacesSpaceInvitationsInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .spaces(params)
        .invitations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSpacesSpaceInvitationsInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['invitations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.spaces>['invitations']>['delete']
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
  const mutationDefaults = getDeleteApiSpacesSpaceInvitationsInvitationMutationOptions<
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

export function getApiSpacesSpaceMembersQueryKey(
  params: Parameters<typeof client.api.spaces>[0],
  options?: Parameters<ReturnType<typeof client.api.spaces>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/spaces/{space}/members', params, keyArgs] as const
}

export function getApiSpacesSpaceMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: Parameters<ReturnType<typeof client.api.spaces>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpacesSpaceMembersQueryKey>
  >({
    queryKey: getApiSpacesSpaceMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .spaces(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpacesSpaceMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spaces>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSpacesSpaceMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSpacesSpaceMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spaces>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spaces>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSpacesSpaceMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSpacesSpaceMembersMemberQueryKey(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
) {
  return ['api', '/api/spaces/{space}/members/{member}', params, params2] as const
}

export function getApiSpacesSpaceMembersMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpacesSpaceMembersMemberQueryKey>
  >({
    queryKey: getApiSpacesSpaceMembersMemberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .spaces(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpacesSpaceMembersMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceMembersMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSpacesSpaceMembersMemberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSpacesSpaceMembersMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpacesSpaceMembersMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSpacesSpaceMembersMemberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiSpacesSpaceMembersMemberMutationKey() {
  return ['api', '/api/spaces/{space}/members/{member}', 'DELETE'] as const
}

export function getDeleteApiSpacesSpaceMembersMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSpacesSpaceMembersMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.spaces(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSpacesSpaceMembersMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.spaces>['members']>['delete']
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
  const mutationDefaults = getDeleteApiSpacesSpaceMembersMemberMutationOptions<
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

export function getPatchApiSpacesSpaceMembersMemberMutationKey() {
  return ['api', '/api/spaces/{space}/members/{member}', 'PATCH'] as const
}

export function getPatchApiSpacesSpaceMembersMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSpacesSpaceMembersMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.spaces(params).members(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSpacesSpaceMembersMember<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.spaces>[0],
  params2: Parameters<ReturnType<typeof client.api.spaces>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.spaces>['members']>['patch']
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
  const mutationDefaults = getPatchApiSpacesSpaceMembersMemberMutationOptions<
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

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUsersMutationKey() {
  return ['api', '/api/users', 'POST'] as const
}

export function getPostApiUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.users.post>[0]
      options?: Parameters<typeof client.api.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.users.post>[0]
          options?: Parameters<typeof client.api.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersUserQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{user}', params, keyArgs] as const
}

export function getApiUsersUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserQueryKey>
  >({
    queryKey: getApiUsersUserQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersUserQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersUserQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiUsersUserMutationKey() {
  return ['api', '/api/users/{user}', 'DELETE'] as const
}

export function getDeleteApiUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUsersUserMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiUsersUserMutationKey() {
  return ['api', '/api/users/{user}', 'PATCH'] as const
}

export function getPatchApiUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUsersUserMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersUserLinkedIdentitiesQueryKey(
  params: Parameters<typeof client.api.users>[0],
) {
  return ['api', '/api/users/{user}/linkedIdentities', params] as const
}

export function getApiUsersUserLinkedIdentitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserLinkedIdentitiesQueryKey>
  >({
    queryKey: getApiUsersUserLinkedIdentitiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .linkedIdentities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserLinkedIdentities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserLinkedIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserLinkedIdentitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserLinkedIdentities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserLinkedIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserLinkedIdentitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersUserLinkedIdentitiesMutationKey() {
  return ['api', '/api/users/{user}/linkedIdentities', 'POST'] as const
}

export function getPostApiUsersUserLinkedIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersUserLinkedIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).linkedIdentities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersUserLinkedIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersUserLinkedIdentitiesMutationOptions<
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

export function getApiUsersUserLinkedIdentitiesLinkedIdentityQueryKey(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']>[0],
) {
  return ['api', '/api/users/{user}/linkedIdentities/{linkedIdentity}', params, params2] as const
}

export function getApiUsersUserLinkedIdentitiesLinkedIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserLinkedIdentitiesLinkedIdentityQueryKey>
  >({
    queryKey: getApiUsersUserLinkedIdentitiesLinkedIdentityQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .linkedIdentities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserLinkedIdentitiesLinkedIdentity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserLinkedIdentitiesLinkedIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserLinkedIdentitiesLinkedIdentityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserLinkedIdentitiesLinkedIdentity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserLinkedIdentitiesLinkedIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserLinkedIdentitiesLinkedIdentityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiUsersUserLinkedIdentitiesLinkedIdentityMutationKey() {
  return ['api', '/api/users/{user}/linkedIdentities/{linkedIdentity}', 'DELETE'] as const
}

export function getDeleteApiUsersUserLinkedIdentitiesLinkedIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersUserLinkedIdentitiesLinkedIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .users(params)
        .linkedIdentities(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersUserLinkedIdentitiesLinkedIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['linkedIdentities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['linkedIdentities']>['delete']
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
  const mutationDefaults = getDeleteApiUsersUserLinkedIdentitiesLinkedIdentityMutationOptions<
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

export function getApiUsersUserNotificationsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{user}/notifications', params, keyArgs] as const
}

export function getApiUsersUserNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserNotificationsQueryKey>
  >({
    queryKey: getApiUsersUserNotificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiUsersUserNotificationsNotificationMutationKey() {
  return ['api', '/api/users/{user}/notifications/{notification}', 'DELETE'] as const
}

export function getDeleteApiUsersUserNotificationsNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['notifications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersUserNotificationsNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .users(params)
        .notifications(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersUserNotificationsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['notifications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['notifications']>['delete']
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
  const mutationDefaults = getDeleteApiUsersUserNotificationsNotificationMutationOptions<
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

export function getPatchApiUsersUserNotificationsNotificationMutationKey() {
  return ['api', '/api/users/{user}/notifications/{notification}', 'PATCH'] as const
}

export function getPatchApiUsersUserNotificationsNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['notifications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersUserNotificationsNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .users(params)
        .notifications(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersUserNotificationsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['notifications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['notifications']>['patch']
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
  const mutationDefaults = getPatchApiUsersUserNotificationsNotificationMutationOptions<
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

export function getApiUsersUserPersonalAccessTokensQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{user}/personalAccessTokens', params, keyArgs] as const
}

export function getApiUsersUserPersonalAccessTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserPersonalAccessTokensQueryKey>
  >({
    queryKey: getApiUsersUserPersonalAccessTokensQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .personalAccessTokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserPersonalAccessTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserPersonalAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserPersonalAccessTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserPersonalAccessTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserPersonalAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserPersonalAccessTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersUserPersonalAccessTokensMutationKey() {
  return ['api', '/api/users/{user}/personalAccessTokens', 'POST'] as const
}

export function getPostApiUsersUserPersonalAccessTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersUserPersonalAccessTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .users(params)
        .personalAccessTokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersUserPersonalAccessTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.users>['personalAccessTokens']['post']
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
  const mutationDefaults = getPostApiUsersUserPersonalAccessTokensMutationOptions<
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

export function getDeleteApiUsersUserPersonalAccessTokensPersonalAccessTokenMutationKey() {
  return ['api', '/api/users/{user}/personalAccessTokens/{personalAccessToken}', 'DELETE'] as const
}

export function getDeleteApiUsersUserPersonalAccessTokensPersonalAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersUserPersonalAccessTokensPersonalAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .users(params)
        .personalAccessTokens(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersUserPersonalAccessTokensPersonalAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['personalAccessTokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['personalAccessTokens']>['delete']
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
    getDeleteApiUsersUserPersonalAccessTokensPersonalAccessTokenMutationOptions<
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

export function getApiUsersUserSettingsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{user}/settings', params, keyArgs] as const
}

export function getApiUsersUserSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserSettingsQueryKey>
  >({
    queryKey: getApiUsersUserSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersUserSettingsSettingQueryKey(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
) {
  return ['api', '/api/users/{user}/settings/{setting}', params, params2] as const
}

export function getApiUsersUserSettingsSettingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserSettingsSettingQueryKey>
  >({
    queryKey: getApiUsersUserSettingsSettingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .settings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserSettingsSetting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserSettingsSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserSettingsSettingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserSettingsSetting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserSettingsSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserSettingsSettingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiUsersUserSettingsSettingMutationKey() {
  return ['api', '/api/users/{user}/settings/{setting}', 'PATCH'] as const
}

export function getPatchApiUsersUserSettingsSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersUserSettingsSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).settings(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersUserSettingsSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['settings']>['patch']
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
  const mutationDefaults = getPatchApiUsersUserSettingsSettingMutationOptions<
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

export function getApiUsersUserSpaceInvitationsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['spaceInvitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{user}/spaceInvitations', params, keyArgs] as const
}

export function getApiUsersUserSpaceInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['spaceInvitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserSpaceInvitationsQueryKey>
  >({
    queryKey: getApiUsersUserSpaceInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .spaceInvitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserSpaceInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserSpaceInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['spaceInvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserSpaceInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserSpaceInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['spaceInvitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserSpaceInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['spaceInvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserSpaceInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersUserStatsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{user}/stats', params, keyArgs] as const
}

export function getApiUsersUserStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserStatsQueryKey>
  >({
    queryKey: getApiUsersUserStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersUserStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersUserStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersUserStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersUserUsageQueryKey(params: Parameters<typeof client.api.users>[0]) {
  return ['api', '/api/users/{user}/usage', params] as const
}

export function getApiUsersUserUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserUsageQueryKey>
  >({
    queryKey: getApiUsersUserUsageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersUserUsageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersUserUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersUserUsageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersUserViewsQueryKey(params: Parameters<typeof client.api.users>[0]) {
  return ['api', '/api/users/{user}/views', params] as const
}

export function getApiUsersUserViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['views']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserViewsQueryKey>
  >({
    queryKey: getApiUsersUserViewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersUserViewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersUserViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersUserViewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUsersUserViewsMutationKey() {
  return ['api', '/api/users/{user}/views', 'POST'] as const
}

export function getPostApiUsersUserViewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['views']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersUserViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersUserViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['views']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['views']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['views']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersUserViewsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersUserViewsViewQueryKey(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
) {
  return ['api', '/api/users/{user}/views/{view}', params, params2] as const
}

export function getApiUsersUserViewsViewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserViewsViewQueryKey>
  >({
    queryKey: getApiUsersUserViewsViewQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .views(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserViewsView<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserViewsViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserViewsViewQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserViewsView<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserViewsViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserViewsViewQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiUsersUserViewsViewMutationKey() {
  return ['api', '/api/users/{user}/views/{view}', 'DELETE'] as const
}

export function getDeleteApiUsersUserViewsViewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersUserViewsViewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).views(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersUserViewsView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['views']>['delete']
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
  const mutationDefaults = getDeleteApiUsersUserViewsViewMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiUsersUserViewsViewMutationKey() {
  return ['api', '/api/users/{user}/views/{view}', 'PATCH'] as const
}

export function getPatchApiUsersUserViewsViewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersUserViewsViewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).views(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersUserViewsView<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['views']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['views']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUsersUserViewsViewMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiUsersUserViewsReorderMutationKey() {
  return ['api', '/api/users/{user}/views:reorder', 'POST'] as const
}

export function getPostApiUsersUserViewsReorderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views:reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['views:reorder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['views:reorder']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['views:reorder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersUserViewsReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params)['views:reorder'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersUserViewsReorder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['views:reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['views:reorder']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['views:reorder']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['views:reorder']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersUserViewsReorderMutationOptions<TError, TOnMutateResult>(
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

export function getApiUsersUserWebhooksQueryKey(params: Parameters<typeof client.api.users>[0]) {
  return ['api', '/api/users/{user}/webhooks', params] as const
}

export function getApiUsersUserWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersUserWebhooksQueryKey>
  >({
    queryKey: getApiUsersUserWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersUserWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersUserWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersUserWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersUserWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersUserWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersUserWebhooksMutationKey() {
  return ['api', '/api/users/{user}/webhooks', 'POST'] as const
}

export function getPostApiUsersUserWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersUserWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersUserWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersUserWebhooksMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUsersUserWebhooksWebhookMutationKey() {
  return ['api', '/api/users/{user}/webhooks/{webhook}', 'DELETE'] as const
}

export function getDeleteApiUsersUserWebhooksWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersUserWebhooksWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersUserWebhooksWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteApiUsersUserWebhooksWebhookMutationOptions<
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

export function getPatchApiUsersUserWebhooksWebhookMutationKey() {
  return ['api', '/api/users/{user}/webhooks/{webhook}', 'PATCH'] as const
}

export function getPatchApiUsersUserWebhooksWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersUserWebhooksWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).webhooks(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersUserWebhooksWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['webhooks']>['patch']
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
  const mutationDefaults = getPatchApiUsersUserWebhooksWebhookMutationOptions<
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

export function getPostApiUsersBatchGetMutationKey() {
  return ['api', '/api/users:batchGet', 'POST'] as const
}

export function getPostApiUsersBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['users:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['users:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['users:batchGet']['post']>[0]
      options?: Parameters<(typeof client.api)['users:batchGet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['users:batchGet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['users:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['users:batchGet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['users:batchGet']['post']>[0]
          options?: Parameters<(typeof client.api)['users:batchGet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersBatchGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
