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

export function getV1HistoryQueryKey() {
  return ['v1', '/v1/history'] as const
}

export function getV1HistoryQueryOptions(options?: Parameters<typeof client.v1.history.get>[0]) {
  return {
    queryKey: getV1HistoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1History<
  TData = Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
          ReturnType<typeof getV1HistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1HistoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.history.get({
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

export function getPostV1HistoryDeleteMutationKey() {
  return ['v1', '/v1/history/delete', 'POST'] as const
}

export function getPostV1HistoryDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.history.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.history.delete.post>[0]
      options?: Parameters<typeof client.v1.history.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HistoryDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.history.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HistoryDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.history.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.history.delete.post>[0]
            options?: Parameters<typeof client.v1.history.delete.post>[1]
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
  const mutationDefaults = getPostV1HistoryDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HistoryDownloadMutationKey() {
  return ['v1', '/v1/history/download', 'POST'] as const
}

export function getPostV1HistoryDownloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.download.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.history.download.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.history.download.post>[0]
      options?: Parameters<typeof client.v1.history.download.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HistoryDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.history.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HistoryDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.download.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.history.download.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.history.download.post>[0]
            options?: Parameters<typeof client.v1.history.download.post>[1]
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
  const mutationDefaults = getPostV1HistoryDownloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1HistoryHistoryItemIdMutationKey() {
  return ['v1', '/v1/history/{history_item_id}', 'DELETE'] as const
}

export function getDeleteV1HistoryHistoryItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.history>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.history>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.history>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1HistoryHistoryItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.history(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1HistoryHistoryItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.history>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.history>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.history>['delete']>[1]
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
  const mutationDefaults = getDeleteV1HistoryHistoryItemIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1HistoryHistoryItemIdAudioQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.history>[0]>,
) {
  return ['v1', '/v1/history/{history_item_id}/audio', toValue(params)] as const
}

export function getV1HistoryHistoryItemIdAudioQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.history>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.history>['audio']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1HistoryHistoryItemIdAudioQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .history(toValue(params))
        .audio.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1HistoryHistoryItemIdAudio<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.history>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1HistoryHistoryItemIdAudioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.history>['audio']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1HistoryHistoryItemIdAudioQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .history(toValue(params))
          .audio.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TextToSpeechVoiceIdMutationKey() {
  return ['v1', '/v1/text-to-speech/{voice_id}', 'POST'] as const
}

export function getPostV1TextToSpeechVoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['text-to-speech']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TextToSpeechVoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['text-to-speech'](toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TextToSpeechVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['text-to-speech']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[1]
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
  const mutationDefaults = getPostV1TextToSpeechVoiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TextToSpeechVoiceIdStreamMutationKey() {
  return ['v1', '/v1/text-to-speech/{voice_id}/stream', 'POST'] as const
}

export function getPostV1TextToSpeechVoiceIdStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['text-to-speech']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TextToSpeechVoiceIdStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['text-to-speech'](toValue(params)).stream.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TextToSpeechVoiceIdStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['text-to-speech']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']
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
  const mutationDefaults = getPostV1TextToSpeechVoiceIdStreamMutationOptions<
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

export function getV1UserQueryKey() {
  return ['v1', '/v1/user'] as const
}

export function getV1UserQueryOptions(options?: Parameters<typeof client.v1.user.get>[0]) {
  return {
    queryKey: getV1UserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1User<
  TData = Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.user.get({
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

export function getV1UserSubscriptionQueryKey() {
  return ['v1', '/v1/user/subscription'] as const
}

export function getV1UserSubscriptionQueryOptions(
  options?: Parameters<typeof client.v1.user.subscription.get>[0],
) {
  return {
    queryKey: getV1UserSubscriptionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.user.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.user.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.user.subscription.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.user.subscription.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.user.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserSubscriptionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.user.subscription.get({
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

export function getV1VoicesQueryKey() {
  return ['v1', '/v1/voices'] as const
}

export function getV1VoicesQueryOptions(options?: Parameters<typeof client.v1.voices.get>[0]) {
  return {
    queryKey: getV1VoicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.voices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Voices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VoicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.voices.get({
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

export function getPostV1VoicesAddMutationKey() {
  return ['v1', '/v1/voices/add', 'POST'] as const
}

export function getPostV1VoicesAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.voices.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.voices.add.post>[0]
      options?: Parameters<typeof client.v1.voices.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VoicesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.voices.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VoicesAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.voices.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.voices.add.post>[0]
            options?: Parameters<typeof client.v1.voices.add.post>[1]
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
  const mutationDefaults = getPostV1VoicesAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1VoicesSettingsDefaultQueryKey() {
  return ['v1', '/v1/voices/settings/default'] as const
}

export function getV1VoicesSettingsDefaultQueryOptions(
  options?: Parameters<typeof client.v1.voices.settings.default.get>[0],
) {
  return {
    queryKey: getV1VoicesSettingsDefaultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.voices.settings.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1VoicesSettingsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1VoicesSettingsDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.voices.settings.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VoicesSettingsDefaultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.voices.settings.default.get({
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

export function getV1VoicesVoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.voices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/voices/{voice_id}', toValue(params), keyArgs] as const
}

export function getV1VoicesVoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.voices>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1VoicesVoiceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .voices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1VoicesVoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1VoicesVoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.voices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1VoicesVoiceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .voices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1VoicesVoiceIdMutationKey() {
  return ['v1', '/v1/voices/{voice_id}', 'DELETE'] as const
}

export function getDeleteV1VoicesVoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1VoicesVoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.voices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1VoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[1]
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
  const mutationDefaults = getDeleteV1VoicesVoiceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1VoicesVoiceIdEditMutationKey() {
  return ['v1', '/v1/voices/{voice_id}/edit', 'POST'] as const
}

export function getPostV1VoicesVoiceIdEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VoicesVoiceIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.voices(toValue(params)).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VoicesVoiceIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[1]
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
  const mutationDefaults = getPostV1VoicesVoiceIdEditMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1VoicesVoiceIdSamplesSampleIdMutationKey() {
  return ['v1', '/v1/voices/{voice_id}/samples/{sample_id}', 'DELETE'] as const
}

export function getDeleteV1VoicesVoiceIdSamplesSampleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.voices>['samples']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1VoicesVoiceIdSamplesSampleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .voices(toValue(params))
        .samples(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1VoicesVoiceIdSamplesSampleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.voices>['samples']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']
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
  const mutationDefaults = getDeleteV1VoicesVoiceIdSamplesSampleIdMutationOptions<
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

export function getV1VoicesVoiceIdSamplesSampleIdAudioQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.voices>['samples']>[0]>,
) {
  return [
    'v1',
    '/v1/voices/{voice_id}/samples/{sample_id}/audio',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1VoicesVoiceIdSamplesSampleIdAudioQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.voices>['samples']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1VoicesVoiceIdSamplesSampleIdAudioQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .voices(toValue(params))
        .samples(toValue(params2))
        .audio.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1VoicesVoiceIdSamplesSampleIdAudio<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.voices>['samples']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1VoicesVoiceIdSamplesSampleIdAudioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1VoicesVoiceIdSamplesSampleIdAudioQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .voices(toValue(params))
          .samples(toValue(params2))
          .audio.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1VoicesVoiceIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
) {
  return ['v1', '/v1/voices/{voice_id}/settings', toValue(params)] as const
}

export function getV1VoicesVoiceIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1VoicesVoiceIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .voices(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1VoicesVoiceIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1VoicesVoiceIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1VoicesVoiceIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .voices(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1VoicesVoiceIdSettingsEditMutationKey() {
  return ['v1', '/v1/voices/{voice_id}/settings/edit', 'POST'] as const
}

export function getPostV1VoicesVoiceIdSettingsEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1VoicesVoiceIdSettingsEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .voices(toValue(params))
        .settings.edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1VoicesVoiceIdSettingsEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.voices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[1]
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
  const mutationDefaults = getPostV1VoicesVoiceIdSettingsEditMutationOptions<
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
