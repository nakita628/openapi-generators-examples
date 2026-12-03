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

export function getAnswersKey() {
  return ['answers'] as const
}

export function getAudioKey() {
  return ['audio'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getClassificationsKey() {
  return ['classifications'] as const
}

export function getCompletionsKey() {
  return ['completions'] as const
}

export function getEditsKey() {
  return ['edits'] as const
}

export function getEmbeddingsKey() {
  return ['embeddings'] as const
}

export function getEnginesKey() {
  return ['engines'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getFineTunesKey() {
  return ['fine-tunes'] as const
}

export function getImagesKey() {
  return ['images'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getModerationsKey() {
  return ['moderations'] as const
}

export function getPostAnswersMutationKey() {
  return ['answers', '/answers', 'POST'] as const
}

export function getPostAnswersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.answers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.answers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.answers.post>[0]
      options?: Parameters<typeof client.answers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnswersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.answers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnswers<
  TError = Exclude<Awaited<ReturnType<typeof client.answers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.answers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.answers.post>[0]
          options?: Parameters<typeof client.answers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnswersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAudioTranscriptionsMutationKey() {
  return ['audio', '/audio/transcriptions', 'POST'] as const
}

export function getPostAudioTranscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.transcriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audio.transcriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audio.transcriptions.post>[0]
      options?: Parameters<typeof client.audio.transcriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudioTranscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audio.transcriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudioTranscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.transcriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audio.transcriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audio.transcriptions.post>[0]
          options?: Parameters<typeof client.audio.transcriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAudioTranscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAudioTranslationsMutationKey() {
  return ['audio', '/audio/translations', 'POST'] as const
}

export function getPostAudioTranslationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.translations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audio.translations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audio.translations.post>[0]
      options?: Parameters<typeof client.audio.translations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudioTranslationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audio.translations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudioTranslations<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.translations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audio.translations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audio.translations.post>[0]
          options?: Parameters<typeof client.audio.translations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAudioTranslationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatCompletionsMutationKey() {
  return ['chat', '/chat/completions', 'POST'] as const
}

export function getPostChatCompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.completions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.completions.post>[0]
      options?: Parameters<typeof client.chat.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.completions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chat.completions.post>[0]
          options?: Parameters<typeof client.chat.completions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClassificationsMutationKey() {
  return ['classifications', '/classifications', 'POST'] as const
}

export function getPostClassificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.classifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.classifications.post>[0]
      options?: Parameters<typeof client.classifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassifications<
  TError = Exclude<Awaited<ReturnType<typeof client.classifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.classifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.classifications.post>[0]
          options?: Parameters<typeof client.classifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCompletionsMutationKey() {
  return ['completions', '/completions', 'POST'] as const
}

export function getPostCompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.completions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.completions.post>[0]
      options?: Parameters<typeof client.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.completions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.completions.post>[0]
          options?: Parameters<typeof client.completions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEditsMutationKey() {
  return ['edits', '/edits', 'POST'] as const
}

export function getPostEditsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.edits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.edits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.edits.post>[0]
      options?: Parameters<typeof client.edits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEdits<
  TError = Exclude<Awaited<ReturnType<typeof client.edits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.edits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.edits.post>[0]
          options?: Parameters<typeof client.edits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEditsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmbeddingsMutationKey() {
  return ['embeddings', '/embeddings', 'POST'] as const
}

export function getPostEmbeddingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embeddings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embeddings.post>[0]
      options?: Parameters<typeof client.embeddings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbeddingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embeddings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmbeddings<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.embeddings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.embeddings.post>[0]
          options?: Parameters<typeof client.embeddings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmbeddingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnginesQueryKey() {
  return ['engines', '/engines'] as const
}

export function getEnginesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.engines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.engines.get>>['error'], null>,
>(options?: Parameters<typeof client.engines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.engines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnginesQueryKey>
  >({
    queryKey: getEnginesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.engines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEngines<
  TData = Extract<Awaited<ReturnType<typeof client.engines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.engines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.engines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnginesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.engines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnginesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEngines<
  TData = Extract<Awaited<ReturnType<typeof client.engines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.engines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.engines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnginesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.engines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnginesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEnginesEngineIdQueryKey(params: Parameters<typeof client.engines>[0]) {
  return ['engines', '/engines/{engine_id}', params] as const
}

export function getEnginesEngineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.engines>[0],
  options?: Parameters<ReturnType<typeof client.engines>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnginesEngineIdQueryKey>
  >({
    queryKey: getEnginesEngineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .engines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnginesEngineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.engines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnginesEngineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.engines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnginesEngineIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnginesEngineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.engines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.engines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnginesEngineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.engines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnginesEngineIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnginesEngineIdSearchMutationKey() {
  return ['engines', '/engines/{engine_id}/search', 'POST'] as const
}

export function getPostEnginesEngineIdSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.engines>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.engines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.engines>['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.engines>['search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.engines>['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnginesEngineIdSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.engines(params).search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnginesEngineIdSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.engines>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.engines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.engines>['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.engines>['search']['post']>[0]
          options?: Parameters<ReturnType<typeof client.engines>['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnginesEngineIdSearchMutationOptions<TError, TOnMutateResult>(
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

export function getFilesQueryKey() {
  return ['files', '/files'] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: Parameters<typeof client.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.post>[0]
          options?: Parameters<typeof client.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}', params] as const
}

export function getFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdQueryKey>
  >({
    queryKey: getFilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFilesFileIdMutationKey() {
  return ['files', '/files/{file_id}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdContentQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}/content', params] as const
}

export function getFilesFileIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdContentQueryKey>
  >({
    queryKey: getFilesFileIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFineTunesQueryKey() {
  return ['fine-tunes', '/fine-tunes'] as const
}

export function getFineTunesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['fine-tunes']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFineTunesQueryKey>
  >({
    queryKey: getFineTunesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fine-tunes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFineTunes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFineTunesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['fine-tunes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFineTunesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFineTunes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['fine-tunes']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFineTunesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['fine-tunes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFineTunesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFineTunesMutationKey() {
  return ['fine-tunes', '/fine-tunes', 'POST'] as const
}

export function getPostFineTunesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fine-tunes']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['fine-tunes']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['fine-tunes']['post']>[0]
      options?: Parameters<(typeof client)['fine-tunes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFineTunesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fine-tunes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFineTunes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fine-tunes']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['fine-tunes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['fine-tunes']['post']>[0]
          options?: Parameters<(typeof client)['fine-tunes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFineTunesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFineTunesFineTuneIdQueryKey(
  params: Parameters<(typeof client)['fine-tunes']>[0],
) {
  return ['fine-tunes', '/fine-tunes/{fine_tune_id}', params] as const
}

export function getFineTunesFineTuneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFineTunesFineTuneIdQueryKey>
  >({
    queryKey: getFineTunesFineTuneIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fine-tunes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFineTunesFineTuneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFineTunesFineTuneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFineTunesFineTuneIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFineTunesFineTuneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFineTunesFineTuneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFineTunesFineTuneIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFineTunesFineTuneIdCancelMutationKey() {
  return ['fine-tunes', '/fine-tunes/{fine_tune_id}/cancel', 'POST'] as const
}

export function getPostFineTunesFineTuneIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fine-tunes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFineTunesFineTuneIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fine-tunes'](params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFineTunesFineTuneIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFineTunesFineTuneIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getFineTunesFineTuneIdEventsQueryKey(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fine-tunes', '/fine-tunes/{fine_tune_id}/events', params, keyArgs] as const
}

export function getFineTunesFineTuneIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFineTunesFineTuneIdEventsQueryKey>
  >({
    queryKey: getFineTunesFineTuneIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fine-tunes'](params).events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFineTunesFineTuneIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFineTunesFineTuneIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFineTunesFineTuneIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFineTunesFineTuneIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fine-tunes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fine-tunes']>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFineTunesFineTuneIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fine-tunes']>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFineTunesFineTuneIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostImagesEditsMutationKey() {
  return ['images', '/images/edits', 'POST'] as const
}

export function getPostImagesEditsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.images.edits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.images.edits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.images.edits.post>[0]
      options?: Parameters<typeof client.images.edits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImagesEditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.edits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImagesEdits<
  TError = Exclude<Awaited<ReturnType<typeof client.images.edits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.images.edits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.images.edits.post>[0]
          options?: Parameters<typeof client.images.edits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImagesEditsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImagesGenerationsMutationKey() {
  return ['images', '/images/generations', 'POST'] as const
}

export function getPostImagesGenerationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.images.generations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.images.generations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.images.generations.post>[0]
      options?: Parameters<typeof client.images.generations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImagesGenerationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.generations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImagesGenerations<
  TError = Exclude<Awaited<ReturnType<typeof client.images.generations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.images.generations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.images.generations.post>[0]
          options?: Parameters<typeof client.images.generations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImagesGenerationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImagesVariationsMutationKey() {
  return ['images', '/images/variations', 'POST'] as const
}

export function getPostImagesVariationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.images.variations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.images.variations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.images.variations.post>[0]
      options?: Parameters<typeof client.images.variations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImagesVariationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images.variations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImagesVariations<
  TError = Exclude<Awaited<ReturnType<typeof client.images.variations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.images.variations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.images.variations.post>[0]
          options?: Parameters<typeof client.images.variations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImagesVariationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelsQueryKey() {
  return ['models', '/models'] as const
}

export function getModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: Parameters<typeof client.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsQueryKey>
  >({
    queryKey: getModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getModelsModelQueryKey(params: Parameters<typeof client.models>[0]) {
  return ['models', '/models/{model}', params] as const
}

export function getModelsModelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelQueryKey>
  >({
    queryKey: getModelsModelQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useModelsModel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getModelsModelQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModelsModel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getModelsModelQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteModelsModelMutationKey() {
  return ['models', '/models/{model}', 'DELETE'] as const
}

export function getDeleteModelsModelMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModelsModel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModelsModelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationsMutationKey() {
  return ['moderations', '/moderations', 'POST'] as const
}

export function getPostModerationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderations.post>[0]
      options?: Parameters<typeof client.moderations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerations<
  TError = Exclude<Awaited<ReturnType<typeof client.moderations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.moderations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.moderations.post>[0]
          options?: Parameters<typeof client.moderations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
