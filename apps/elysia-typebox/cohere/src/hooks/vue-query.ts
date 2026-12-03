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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV1ChatMutationKey() {
  return ['v1', '/v1/chat', 'POST'] as const
}

export function getPostV1ChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.chat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.chat.post>[0]
      options?: Parameters<typeof client.v1.chat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Chat<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.chat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.chat.post>[0]
            options?: Parameters<typeof client.v1.chat.post>[1]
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
  const mutationDefaults = getPostV1ChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ChatMutationKey() {
  return ['v2', '/v2/chat', 'POST'] as const
}

export function getPostV2ChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.chat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.chat.post>[0]
      options?: Parameters<typeof client.v2.chat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Chat<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.chat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.chat.post>[0]
            options?: Parameters<typeof client.v2.chat.post>[1]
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
  const mutationDefaults = getPostV2ChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ParseMutationKey() {
  return ['v2', '/v2/parse', 'POST'] as const
}

export function getPostV2ParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.parse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.parse.post>[0]
      options?: Parameters<typeof client.v2.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Parse<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.parse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.parse.post>[0]
            options?: Parameters<typeof client.v2.parse.post>[1]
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
  const mutationDefaults = getPostV2ParseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1GenerateMutationKey() {
  return ['v1', '/v1/generate', 'POST'] as const
}

export function getPostV1GenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.generate.post>[0]
      options?: Parameters<typeof client.v1.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Generate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.generate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.generate.post>[0]
            options?: Parameters<typeof client.v1.generate.post>[1]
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
  const mutationDefaults = getPostV1GenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1EmbedMutationKey() {
  return ['v1', '/v1/embed', 'POST'] as const
}

export function getPostV1EmbedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.embed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.embed.post>[0]
      options?: Parameters<typeof client.v1.embed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmbedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.embed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Embed<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.embed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.embed.post>[0]
            options?: Parameters<typeof client.v1.embed.post>[1]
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
  const mutationDefaults = getPostV1EmbedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbedMutationKey() {
  return ['v2', '/v2/embed', 'POST'] as const
}

export function getPostV2EmbedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.embed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.embed.post>[0]
      options?: Parameters<typeof client.v2.embed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.embed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Embed<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.embed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.embed.post>[0]
            options?: Parameters<typeof client.v2.embed.post>[1]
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
  const mutationDefaults = getPostV2EmbedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2AudioTranscriptionsMutationKey() {
  return ['v2', '/v2/audio/transcriptions', 'POST'] as const
}

export function getPostV2AudioTranscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.audio.transcriptions.post>[0]
      options?: Parameters<typeof client.v2.audio.transcriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AudioTranscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio.transcriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AudioTranscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.audio.transcriptions.post>[0]
            options?: Parameters<typeof client.v2.audio.transcriptions.post>[1]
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
  const mutationDefaults = getPostV2AudioTranscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BatchesQueryKey(options?: Parameters<typeof client.v2.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/batches', keyArgs] as const
}

export function getV2BatchesQueryOptions(options?: Parameters<typeof client.v2.batches.get>[0]) {
  return {
    queryKey: getV2BatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.batches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Batches<
  TData = Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
          ReturnType<typeof getV2BatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.batches.get({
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

export function getPostV2BatchesMutationKey() {
  return ['v2', '/v2/batches', 'POST'] as const
}

export function getPostV2BatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.batches.post>[0]
      options?: Parameters<typeof client.v2.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.batches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.batches.post>[0]
            options?: Parameters<typeof client.v2.batches.post>[1]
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
  const mutationDefaults = getPostV2BatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BatchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
) {
  return ['v2', '/v2/batches/{id}', toValue(params)] as const
}

export function getV2BatchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.batches>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BatchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .batches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BatchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BatchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BatchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .batches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmbedJobsQueryKey() {
  return ['v1', '/v1/embed-jobs'] as const
}

export function getV1EmbedJobsQueryOptions(
  options?: Parameters<(typeof client.v1)['embed-jobs']['get']>[0],
) {
  return {
    queryKey: getV1EmbedJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['embed-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmbedJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmbedJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['embed-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmbedJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['embed-jobs'].get({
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

export function getPostV1EmbedJobsMutationKey() {
  return ['v1', '/v1/embed-jobs', 'POST'] as const
}

export function getPostV1EmbedJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['embed-jobs']['post']>[0]
      options?: Parameters<(typeof client.v1)['embed-jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmbedJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['embed-jobs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmbedJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['embed-jobs']['post']>[0]
            options?: Parameters<(typeof client.v1)['embed-jobs']['post']>[1]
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
  const mutationDefaults = getPostV1EmbedJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EmbedJobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['embed-jobs']>[0]>,
) {
  return ['v1', '/v1/embed-jobs/{id}', toValue(params)] as const
}

export function getV1EmbedJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['embed-jobs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EmbedJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['embed-jobs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmbedJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['embed-jobs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmbedJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EmbedJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['embed-jobs'](toValue(params)).get({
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

export function getPostV1EmbedJobsIdCancelMutationKey() {
  return ['v1', '/v1/embed-jobs/{id}/cancel', 'POST'] as const
}

export function getPostV1EmbedJobsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['embed-jobs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmbedJobsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['embed-jobs'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmbedJobsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['embed-jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[1]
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
  const mutationDefaults = getPostV1EmbedJobsIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1RerankMutationKey() {
  return ['v1', '/v1/rerank', 'POST'] as const
}

export function getPostV1RerankMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.rerank.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rerank.post>[0]
      options?: Parameters<typeof client.v1.rerank.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RerankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rerank.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Rerank<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.rerank.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.rerank.post>[0]
            options?: Parameters<typeof client.v1.rerank.post>[1]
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
  const mutationDefaults = getPostV1RerankMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2RerankMutationKey() {
  return ['v2', '/v2/rerank', 'POST'] as const
}

export function getPostV2RerankMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.rerank.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.rerank.post>[0]
      options?: Parameters<typeof client.v2.rerank.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RerankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.rerank.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Rerank<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.rerank.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.rerank.post>[0]
            options?: Parameters<typeof client.v2.rerank.post>[1]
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
  const mutationDefaults = getPostV2RerankMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ClassifyMutationKey() {
  return ['v1', '/v1/classify', 'POST'] as const
}

export function getPostV1ClassifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.classify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.classify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.classify.post>[0]
      options?: Parameters<typeof client.v1.classify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClassifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.classify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Classify<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.classify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.classify.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.classify.post>[0]
            options?: Parameters<typeof client.v1.classify.post>[1]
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
  const mutationDefaults = getPostV1ClassifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatasetsQueryKey(options?: Parameters<typeof client.v1.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets', keyArgs] as const
}

export function getV1DatasetsQueryOptions(options?: Parameters<typeof client.v1.datasets.get>[0]) {
  return {
    queryKey: getV1DatasetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Datasets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DatasetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.datasets.get({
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

export function getPostV1DatasetsMutationKey() {
  return ['v1', '/v1/datasets', 'POST'] as const
}

export function getPostV1DatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.datasets.post>[0]
      options: Parameters<typeof client.v1.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.datasets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.datasets.post>[0]
            options: Parameters<typeof client.v1.datasets.post>[1]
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
  const mutationDefaults = getPostV1DatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatasetsUsageQueryKey() {
  return ['v1', '/v1/datasets/usage'] as const
}

export function getV1DatasetsUsageQueryOptions(
  options?: Parameters<typeof client.v1.datasets.usage.get>[0],
) {
  return {
    queryKey: getV1DatasetsUsageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.datasets.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsUsage<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.datasets.usage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.datasets.usage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.datasets.usage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.datasets.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DatasetsUsageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.datasets.usage.get({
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

export function getV1DatasetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
) {
  return ['v1', '/v1/datasets/{id}', toValue(params)] as const
}

export function getV1DatasetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datasets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datasets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DatasetsIdMutationKey() {
  return ['v1', '/v1/datasets/{id}', 'DELETE'] as const
}

export function getDeleteV1DatasetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DatasetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datasets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datasets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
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
  const mutationDefaults = getDeleteV1DatasetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SummarizeMutationKey() {
  return ['v1', '/v1/summarize', 'POST'] as const
}

export function getPostV1SummarizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.summarize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.summarize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.summarize.post>[0]
      options?: Parameters<typeof client.v1.summarize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SummarizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.summarize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Summarize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.summarize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.summarize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.summarize.post>[0]
            options?: Parameters<typeof client.v1.summarize.post>[1]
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
  const mutationDefaults = getPostV1SummarizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TokenizeMutationKey() {
  return ['v1', '/v1/tokenize', 'POST'] as const
}

export function getPostV1TokenizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokenize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokenize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.tokenize.post>[0]
      options?: Parameters<typeof client.v1.tokenize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TokenizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tokenize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Tokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokenize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokenize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.tokenize.post>[0]
            options?: Parameters<typeof client.v1.tokenize.post>[1]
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
  const mutationDefaults = getPostV1TokenizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DetokenizeMutationKey() {
  return ['v1', '/v1/detokenize', 'POST'] as const
}

export function getPostV1DetokenizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.detokenize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.detokenize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.detokenize.post>[0]
      options?: Parameters<typeof client.v1.detokenize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DetokenizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.detokenize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Detokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.detokenize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.detokenize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.detokenize.post>[0]
            options?: Parameters<typeof client.v1.detokenize.post>[1]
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
  const mutationDefaults = getPostV1DetokenizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConnectorsQueryKey(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors', keyArgs] as const
}

export function getV1ConnectorsQueryOptions(
  options?: Parameters<typeof client.v1.connectors.get>[0],
) {
  return {
    queryKey: getV1ConnectorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Connectors<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ConnectorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ConnectorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.connectors.get({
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

export function getPostV1ConnectorsMutationKey() {
  return ['v1', '/v1/connectors', 'POST'] as const
}

export function getPostV1ConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connectors.post>[0]
      options?: Parameters<typeof client.v1.connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.connectors.post>[0]
            options?: Parameters<typeof client.v1.connectors.post>[1]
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
  const mutationDefaults = getPostV1ConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConnectorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>,
) {
  return ['v1', '/v1/connectors/{id}', toValue(params)] as const
}

export function getV1ConnectorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ConnectorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .connectors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ConnectorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ConnectorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .connectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ConnectorsIdMutationKey() {
  return ['v1', '/v1/connectors/{id}', 'DELETE'] as const
}

export function getDeleteV1ConnectorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ConnectorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ConnectorsIdMutationKey() {
  return ['v1', '/v1/connectors/{id}', 'PATCH'] as const
}

export function getPatchV1ConnectorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ConnectorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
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
  const mutationDefaults = getPatchV1ConnectorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ConnectorsIdOauthAuthorizeMutationKey() {
  return ['v1', '/v1/connectors/{id}/oauth/authorize', 'POST'] as const
}

export function getPostV1ConnectorsIdOauthAuthorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsIdOauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(toValue(params))
        .oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectorsIdOauthAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']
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
  const mutationDefaults = getPostV1ConnectorsIdOauthAuthorizeMutationOptions<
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

export function getV1ModelsModelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.models>[0]>,
) {
  return ['v1', '/v1/models/{model}', toValue(params)] as const
}

export function getV1ModelsModelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.models>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ModelsModelQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ModelsModel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ModelsModelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ModelsModelQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ModelsQueryKey(options?: Parameters<typeof client.v1.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/models', keyArgs] as const
}

export function getV1ModelsQueryOptions(options?: Parameters<typeof client.v1.models.get>[0]) {
  return {
    queryKey: getV1ModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Models<
  TData = Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.models.get({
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

export function getPostV1CheckApiKeyMutationKey() {
  return ['v1', '/v1/check-api-key', 'POST'] as const
}

export function getPostV1CheckApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['check-api-key']['post']>[0]
      options?: Parameters<(typeof client.v1)['check-api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CheckApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['check-api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CheckApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.v1)['check-api-key']['post']>[0]
            options?: Parameters<(typeof client.v1)['check-api-key']['post']>[1]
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
  const mutationDefaults = getPostV1CheckApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FinetuningFinetunedModelsQueryKey(
  options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/finetuning/finetuned-models', keyArgs] as const
}

export function getV1FinetuningFinetunedModelsQueryOptions(
  options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['get']>[0],
) {
  return {
    queryKey: getV1FinetuningFinetunedModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinetuningFinetunedModels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinetuningFinetunedModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FinetuningFinetunedModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'].get({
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

export function getPostV1FinetuningFinetunedModelsMutationKey() {
  return ['v1', '/v1/finetuning/finetuned-models', 'POST'] as const
}

export function getPostV1FinetuningFinetunedModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[0]
      options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FinetuningFinetunedModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FinetuningFinetunedModels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[0]
            options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[1]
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
  const mutationDefaults = getPostV1FinetuningFinetunedModelsMutationOptions<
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

export function getV1FinetuningFinetunedModelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
) {
  return ['v1', '/v1/finetuning/finetuned-models/{id}', toValue(params)] as const
}

export function getV1FinetuningFinetunedModelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FinetuningFinetunedModelsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinetuningFinetunedModelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinetuningFinetunedModelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FinetuningFinetunedModelsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1FinetuningFinetunedModelsIdMutationKey() {
  return ['v1', '/v1/finetuning/finetuned-models/{id}', 'DELETE'] as const
}

export function getDeleteV1FinetuningFinetunedModelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FinetuningFinetunedModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FinetuningFinetunedModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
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
  const mutationDefaults = getDeleteV1FinetuningFinetunedModelsIdMutationOptions<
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

export function getPatchV1FinetuningFinetunedModelsIdMutationKey() {
  return ['v1', '/v1/finetuning/finetuned-models/{id}', 'PATCH'] as const
}

export function getPatchV1FinetuningFinetunedModelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1FinetuningFinetunedModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1FinetuningFinetunedModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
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
  const mutationDefaults = getPatchV1FinetuningFinetunedModelsIdMutationOptions<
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

export function getV1FinetuningFinetunedModelsFinetunedModelIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/finetuning/finetuned-models/{finetuned_model_id}/events',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinetuningFinetunedModelsFinetunedModelIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinetuningFinetunedModelsFinetunedModelIdEventsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'](
        toValue(params),
      ).events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinetuningFinetunedModelsFinetunedModelIdEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinetuningFinetunedModelsFinetunedModelIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinetuningFinetunedModelsFinetunedModelIdEventsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'](
          toValue(params),
        ).events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['training-step-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/finetuning/finetuned-models/{finetuned_model_id}/training-step-metrics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['training-step-metrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.finetuning['finetuned-models'](toValue(params))[
        'training-step-metrics'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.finetuning)['finetuned-models']
        >['training-step-metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.finetuning)['finetuned-models']
        >['training-step-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.finetuning)['finetuned-models']
                >['training-step-metrics']['get']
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
                  (typeof client.v1.finetuning)['finetuned-models']
                >['training-step-metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['training-step-metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'](toValue(params))[
          'training-step-metrics'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
