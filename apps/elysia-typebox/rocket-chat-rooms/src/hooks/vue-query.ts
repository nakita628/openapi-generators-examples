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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiV1ChannelsCreateMutationKey() {
  return ['api', '/api/v1/channels.create', 'POST'] as const
}

export function getPostApiV1ChannelsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.create']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsAddAllMutationKey() {
  return ['api', '/api/v1/channels.addAll', 'POST'] as const
}

export function getPostApiV1ChannelsAddAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addAll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.addAll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.addAll']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.addAll']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsAddAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.addAll'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsAddAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addAll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.addAll']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.addAll']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.addAll']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsAddAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsAddLeaderMutationKey() {
  return ['api', '/api/v1/channels.addLeader', 'POST'] as const
}

export function getPostApiV1ChannelsAddLeaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.addLeader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.addLeader']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.addLeader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsAddLeaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.addLeader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsAddLeader<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.addLeader']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.addLeader']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.addLeader']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsAddLeaderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsAddModeratorMutationKey() {
  return ['api', '/api/v1/channels.addModerator', 'POST'] as const
}

export function getPostApiV1ChannelsAddModeratorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.addModerator']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.addModerator']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.addModerator']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsAddModeratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.addModerator'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsAddModerator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.addModerator']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.addModerator']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.addModerator']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsAddModeratorMutationOptions<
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

export function getPostApiV1ChannelsAddOwnerMutationKey() {
  return ['api', '/api/v1/channels.addOwner', 'POST'] as const
}

export function getPostApiV1ChannelsAddOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.addOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.addOwner']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.addOwner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsAddOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.addOwner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsAddOwner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.addOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.addOwner']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.addOwner']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.addOwner']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsAddOwnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChannelsAnonymousreadQueryKey(
  options?: Parameters<(typeof client.api.v1)['channels.anonymousread']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.anonymousread', keyArgs] as const
}

export function getApiV1ChannelsAnonymousreadQueryOptions(
  options?: Parameters<(typeof client.api.v1)['channels.anonymousread']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsAnonymousreadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.anonymousread'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsAnonymousread<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.anonymousread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.anonymousread']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.anonymousread']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.anonymousread']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsAnonymousreadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['channels.anonymousread']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsAnonymousreadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.anonymousread'].get({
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

export function getPostApiV1ChannelsArchiveMutationKey() {
  return ['api', '/api/v1/channels.archive', 'POST'] as const
}

export function getPostApiV1ChannelsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.archive']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.archive']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.archive']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsCloseMutationKey() {
  return ['api', '/api/v1/channels.close', 'POST'] as const
}

export function getPostApiV1ChannelsCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.close']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.close'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsClose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.close']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.close']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.close']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsCloseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChannelsCountersQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.counters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.counters', keyArgs] as const
}

export function getApiV1ChannelsCountersQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.counters']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsCountersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.counters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsCounters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.counters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.counters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.counters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsCountersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.counters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsCountersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.counters'].get({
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

export function getPostApiV1ChannelsDeleteMutationKey() {
  return ['api', '/api/v1/channels.delete', 'POST'] as const
}

export function getPostApiV1ChannelsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChannelsFilesQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.files', keyArgs] as const
}

export function getApiV1ChannelsFilesQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.files']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.files'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.files']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.files'].get({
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

export function getApiV1ChannelsHistoryQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.history', keyArgs] as const
}

export function getApiV1ChannelsHistoryQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.history']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.history'].get({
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

export function getApiV1ChannelsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.info', keyArgs] as const
}

export function getApiV1ChannelsInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.info']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.info'].get({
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

export function getPostApiV1ChannelsInviteMutationKey() {
  return ['api', '/api/v1/channels.invite', 'POST'] as const
}

export function getPostApiV1ChannelsInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.invite']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.invite']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.invite']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsJoinMutationKey() {
  return ['api', '/api/v1/channels.join', 'POST'] as const
}

export function getPostApiV1ChannelsJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.join']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.join'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.join']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.join']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsJoinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsKickMutationKey() {
  return ['api', '/api/v1/channels.kick', 'POST'] as const
}

export function getPostApiV1ChannelsKickMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.kick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.kick']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.kick']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['channels.kick']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsKickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.kick'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsKick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.kick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.kick']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.kick']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['channels.kick']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsKickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsLeaveMutationKey() {
  return ['api', '/api/v1/channels.leave', 'POST'] as const
}

export function getPostApiV1ChannelsLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.leave']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.leave'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.leave']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.leave']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsLeaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChannelsListJoinedQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.list.joined']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.list.joined', keyArgs] as const
}

export function getApiV1ChannelsListJoinedQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.list.joined']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsListJoinedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.list.joined'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsListJoined<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.list.joined']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.list.joined']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.list.joined']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.list.joined']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsListJoinedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.list.joined']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsListJoinedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.list.joined'].get({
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

export function getApiV1ChannelsListQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.list', keyArgs] as const
}

export function getApiV1ChannelsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.list']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.list'].get({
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

export function getApiV1ChannelsMembersQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.members', keyArgs] as const
}

export function getApiV1ChannelsMembersQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.members']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.members']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.members'].get({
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

export function getApiV1ChannelsMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.messages', keyArgs] as const
}

export function getApiV1ChannelsMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.messages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.messages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.messages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.messages'].get({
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

export function getApiV1ChannelsModeratorsQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.moderators', keyArgs] as const
}

export function getApiV1ChannelsModeratorsQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.moderators']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsModeratorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.moderators'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsModerators<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.moderators']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.moderators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.moderators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsModeratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.moderators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsModeratorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.moderators'].get({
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

export function getApiV1ChannelsOnlineQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.online']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.online', keyArgs] as const
}

export function getApiV1ChannelsOnlineQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.online']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsOnlineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.online'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsOnline<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.online']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.online']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.online']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.online']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsOnlineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.online']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsOnlineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.online'].get({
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

export function getPostApiV1ChannelsOpenMutationKey() {
  return ['api', '/api/v1/channels.open', 'POST'] as const
}

export function getPostApiV1ChannelsOpenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.open']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.open']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.open']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.open'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsOpen<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.open']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.open']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.open']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsRemoveLeaderMutationKey() {
  return ['api', '/api/v1/channels.removeLeader', 'POST'] as const
}

export function getPostApiV1ChannelsRemoveLeaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.removeLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.removeLeader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.removeLeader']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.removeLeader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsRemoveLeaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.removeLeader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsRemoveLeader<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.removeLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.removeLeader']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.removeLeader']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.removeLeader']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsRemoveLeaderMutationOptions<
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

export function getPostApiV1ChannelsRemoveModeratorMutationKey() {
  return ['api', '/api/v1/channels.removeModerator', 'POST'] as const
}

export function getPostApiV1ChannelsRemoveModeratorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.removeModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.removeModerator']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.removeModerator']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.removeModerator']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsRemoveModeratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.removeModerator'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsRemoveModerator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.removeModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.removeModerator']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.removeModerator']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.removeModerator']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsRemoveModeratorMutationOptions<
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

export function getPostApiV1ChannelsRemoveOwnerMutationKey() {
  return ['api', '/api/v1/channels.removeOwner', 'POST'] as const
}

export function getPostApiV1ChannelsRemoveOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.removeOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.removeOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.removeOwner']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.removeOwner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsRemoveOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.removeOwner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsRemoveOwner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.removeOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.removeOwner']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.removeOwner']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.removeOwner']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsRemoveOwnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsRenameMutationKey() {
  return ['api', '/api/v1/channels.rename', 'POST'] as const
}

export function getPostApiV1ChannelsRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.rename']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.rename'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.rename']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.rename']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.rename']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsRenameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChannelsRolesQueryKey(
  options?: Parameters<(typeof client.api.v1)['channels.roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.roles', keyArgs] as const
}

export function getApiV1ChannelsRolesQueryOptions(
  options?: Parameters<(typeof client.api.v1)['channels.roles']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.roles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['channels.roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.roles'].get({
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

export function getPostApiV1ChannelsSetAnnouncementMutationKey() {
  return ['api', '/api/v1/channels.setAnnouncement', 'POST'] as const
}

export function getPostApiV1ChannelsSetAnnouncementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setAnnouncement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setAnnouncement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setAnnouncement']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setAnnouncement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetAnnouncementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setAnnouncement'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetAnnouncement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setAnnouncement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setAnnouncement']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setAnnouncement']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setAnnouncement']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetAnnouncementMutationOptions<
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

export function getPostApiV1ChannelsSetCustomFieldsMutationKey() {
  return ['api', '/api/v1/channels.setCustomFields', 'POST'] as const
}

export function getPostApiV1ChannelsSetCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setCustomFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setCustomFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setCustomFields']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setCustomFields']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setCustomFields'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetCustomFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setCustomFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setCustomFields']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setCustomFields']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setCustomFields']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetCustomFieldsMutationOptions<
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

export function getPostApiV1ChannelsSetDefaultMutationKey() {
  return ['api', '/api/v1/channels.setDefault', 'POST'] as const
}

export function getPostApiV1ChannelsSetDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setDefault']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setDefault']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setDefault']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setDefault']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setDefault'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetDefault<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setDefault']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setDefault']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setDefault']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setDefault']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetDefaultMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsSetDescriptionMutationKey() {
  return ['api', '/api/v1/channels.setDescription', 'POST'] as const
}

export function getPostApiV1ChannelsSetDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setDescription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setDescription']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setDescription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setDescription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetDescription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setDescription']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setDescription']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setDescription']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetDescriptionMutationOptions<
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

export function getPostApiV1ChannelsSetJoinCodeMutationKey() {
  return ['api', '/api/v1/channels.setJoinCode', 'POST'] as const
}

export function getPostApiV1ChannelsSetJoinCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setJoinCode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setJoinCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setJoinCode']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setJoinCode']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetJoinCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setJoinCode'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetJoinCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setJoinCode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setJoinCode']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setJoinCode']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setJoinCode']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetJoinCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsSetPurposeMutationKey() {
  return ['api', '/api/v1/channels.setPurpose', 'POST'] as const
}

export function getPostApiV1ChannelsSetPurposeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setPurpose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setPurpose']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setPurpose']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setPurpose']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetPurposeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setPurpose'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetPurpose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setPurpose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setPurpose']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setPurpose']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setPurpose']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetPurposeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsSetReadOnlyMutationKey() {
  return ['api', '/api/v1/channels.setReadOnly', 'POST'] as const
}

export function getPostApiV1ChannelsSetReadOnlyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setReadOnly']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setReadOnly']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setReadOnly']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setReadOnly']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetReadOnlyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setReadOnly'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetReadOnly<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setReadOnly']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setReadOnly']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setReadOnly']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setReadOnly']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetReadOnlyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsSetTopicMutationKey() {
  return ['api', '/api/v1/channels.setTopic', 'POST'] as const
}

export function getPostApiV1ChannelsSetTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setTopic']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setTopic']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setTopic']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setTopic']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsSetTypeMutationKey() {
  return ['api', '/api/v1/channels.setType', 'POST'] as const
}

export function getPostApiV1ChannelsSetTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.setType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.setType']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.setType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsSetTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.setType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsSetType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.setType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.setType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.setType']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.setType']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsSetTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChannelsUnarchiveMutationKey() {
  return ['api', '/api/v1/channels.unarchive', 'POST'] as const
}

export function getPostApiV1ChannelsUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.unarchive']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.unarchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.unarchive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsUnarchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.unarchive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.unarchive']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.unarchive']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsUnarchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChannelsGetAllUserMentionsByChannelQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.getAllUserMentionsByChannel', keyArgs] as const
}

export function getApiV1ChannelsGetAllUserMentionsByChannelQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsGetAllUserMentionsByChannelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.getAllUserMentionsByChannel'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsGetAllUserMentionsByChannel<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsGetAllUserMentionsByChannelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.getAllUserMentionsByChannel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsGetAllUserMentionsByChannelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.getAllUserMentionsByChannel'].get({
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

export function getApiV1ChannelsGetIntegrationsQueryKey(
  options: Parameters<(typeof client.api.v1)['channels.getIntegrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/channels.getIntegrations', keyArgs] as const
}

export function getApiV1ChannelsGetIntegrationsQueryOptions(
  options: Parameters<(typeof client.api.v1)['channels.getIntegrations']['get']>[0],
) {
  return {
    queryKey: getApiV1ChannelsGetIntegrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['channels.getIntegrations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChannelsGetIntegrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['channels.getIntegrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.getIntegrations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.getIntegrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.getIntegrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChannelsGetIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['channels.getIntegrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChannelsGetIntegrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['channels.getIntegrations'].get({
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

export function getPostApiV1ChannelsConvertToTeamMutationKey() {
  return ['api', '/api/v1/channels.convertToTeam', 'POST'] as const
}

export function getPostApiV1ChannelsConvertToTeamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.convertToTeam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['channels.convertToTeam']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['channels.convertToTeam']['post']>[0]
      options: Parameters<(typeof client.api.v1)['channels.convertToTeam']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChannelsConvertToTeamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['channels.convertToTeam'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChannelsConvertToTeam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['channels.convertToTeam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['channels.convertToTeam']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['channels.convertToTeam']['post']>[0]
            options: Parameters<(typeof client.api.v1)['channels.convertToTeam']['post']>[1]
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
  const mutationDefaults = getPostApiV1ChannelsConvertToTeamMutationOptions<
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

export function getPostApiV1RoomsSaveNotificationMutationKey() {
  return ['api', '/api/v1/rooms.saveNotification', 'POST'] as const
}

export function getPostApiV1RoomsSaveNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.saveNotification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.saveNotification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.saveNotification']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.saveNotification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsSaveNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.saveNotification'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsSaveNotification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.saveNotification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.saveNotification']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.saveNotification']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.saveNotification']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsSaveNotificationMutationOptions<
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

export function getPostApiV1RoomsSaveDraftMutationKey() {
  return ['api', '/api/v1/rooms.saveDraft', 'POST'] as const
}

export function getPostApiV1RoomsSaveDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.saveDraft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.saveDraft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.saveDraft']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.saveDraft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsSaveDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.saveDraft'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsSaveDraft<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.saveDraft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.saveDraft']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.saveDraft']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.saveDraft']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsSaveDraftMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RoomsAdminRoomsQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.adminRooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.adminRooms', keyArgs] as const
}

export function getApiV1RoomsAdminRoomsQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.adminRooms']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsAdminRoomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.adminRooms'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsAdminRooms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsAdminRoomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.adminRooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsAdminRoomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.adminRooms'].get({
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

export function getPostApiV1RoomsCleanHistoryMutationKey() {
  return ['api', '/api/v1/rooms.cleanHistory', 'POST'] as const
}

export function getPostApiV1RoomsCleanHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.cleanHistory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.cleanHistory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.cleanHistory']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.cleanHistory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsCleanHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.cleanHistory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsCleanHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.cleanHistory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.cleanHistory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.cleanHistory']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.cleanHistory']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsCleanHistoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RoomsHistoryQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.history', keyArgs] as const
}

export function getApiV1RoomsHistoryQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.history']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.history'].get({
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

export function getApiV1RoomsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.info', keyArgs] as const
}

export function getApiV1RoomsInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.info']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['rooms.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.info'].get({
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

export function getApiV1RoomsGetDiscussionsQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.getDiscussions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.getDiscussions', keyArgs] as const
}

export function getApiV1RoomsGetDiscussionsQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.getDiscussions']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsGetDiscussionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.getDiscussions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsGetDiscussions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.getDiscussions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.getDiscussions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.getDiscussions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.getDiscussions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsGetDiscussionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.getDiscussions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsGetDiscussionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.getDiscussions'].get({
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

export function getApiV1RoomsGetQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.get', keyArgs] as const
}

export function getApiV1RoomsGetQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.get']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['rooms.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.get']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.get']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.get'].get({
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

export function getPostApiV1RoomsJoinMutationKey() {
  return ['api', '/api/v1/rooms.join', 'POST'] as const
}

export function getPostApiV1RoomsJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.join']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.join'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.join']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.join']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsJoinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsLeaveMutationKey() {
  return ['api', '/api/v1/rooms.leave', 'POST'] as const
}

export function getPostApiV1RoomsLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.leave']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.leave'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.leave']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.leave']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsLeaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsDeleteMutationKey() {
  return ['api', '/api/v1/rooms.delete', 'POST'] as const
}

export function getPostApiV1RoomsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsFavoriteMutationKey() {
  return ['api', '/api/v1/rooms.favorite', 'POST'] as const
}

export function getPostApiV1RoomsFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.favorite']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.favorite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsFavorite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.favorite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.favorite']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.favorite']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsFavoriteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RoomsAutocompleteAvailableForTeamsQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.autocomplete.availableForTeams', keyArgs] as const
}

export function getApiV1RoomsAutocompleteAvailableForTeamsQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsAutocompleteAvailableForTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.autocomplete.availableForTeams'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsAutocompleteAvailableForTeams<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsAutocompleteAvailableForTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.autocomplete.availableForTeams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsAutocompleteAvailableForTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.autocomplete.availableForTeams'].get({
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

export function getApiV1RoomsAutocompleteChannelAndPrivateQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.autocomplete.channelAndPrivate', keyArgs] as const
}

export function getApiV1RoomsAutocompleteChannelAndPrivateQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsAutocompleteChannelAndPrivateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.autocomplete.channelAndPrivate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsAutocompleteChannelAndPrivate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsAutocompleteChannelAndPrivateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.autocomplete.channelAndPrivate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsAutocompleteChannelAndPrivateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.autocomplete.channelAndPrivate'].get({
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

export function getApiV1RoomsAutocompleteAdminRoomsQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.autocomplete.adminRooms', keyArgs] as const
}

export function getApiV1RoomsAutocompleteAdminRoomsQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsAutocompleteAdminRoomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.autocomplete.adminRooms'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsAutocompleteAdminRooms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsAutocompleteAdminRoomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.autocomplete.adminRooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsAutocompleteAdminRoomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.autocomplete.adminRooms'].get({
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

export function getApiV1RoomsAdminRoomsGetRoomQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.adminRooms.getRoom', keyArgs] as const
}

export function getApiV1RoomsAdminRoomsGetRoomQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsAdminRoomsGetRoomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.adminRooms.getRoom'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsAdminRoomsGetRoom<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsAdminRoomsGetRoomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.adminRooms.getRoom']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsAdminRoomsGetRoomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.adminRooms.getRoom'].get({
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

export function getPostApiV1RoomsSaveRoomSettingsMutationKey() {
  return ['api', '/api/v1/rooms.saveRoomSettings', 'POST'] as const
}

export function getPostApiV1RoomsSaveRoomSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsSaveRoomSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.saveRoomSettings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsSaveRoomSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.saveRoomSettings']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsSaveRoomSettingsMutationOptions<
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

export function getApiV1RoomsNameExistsQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.nameExists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.nameExists', keyArgs] as const
}

export function getApiV1RoomsNameExistsQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.nameExists']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsNameExistsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.nameExists'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsNameExists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.nameExists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.nameExists']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.nameExists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.nameExists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsNameExistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.nameExists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsNameExistsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.nameExists'].get({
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

export function getPostApiV1RoomsChangeArchivationStateMutationKey() {
  return ['api', '/api/v1/rooms.changeArchivationState', 'POST'] as const
}

export function getPostApiV1RoomsChangeArchivationStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.changeArchivationState']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.changeArchivationState']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.changeArchivationState']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.changeArchivationState']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsChangeArchivationStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.changeArchivationState'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsChangeArchivationState<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.changeArchivationState']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.changeArchivationState']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.changeArchivationState']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.changeArchivationState']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsChangeArchivationStateMutationOptions<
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

export function getPostApiV1RoomsExportMutationKey() {
  return ['api', '/api/v1/rooms.export', 'POST'] as const
}

export function getPostApiV1RoomsExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.export']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.export']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.export']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsMuteUserMutationKey() {
  return ['api', '/api/v1/rooms.muteUser', 'POST'] as const
}

export function getPostApiV1RoomsMuteUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.muteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.muteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.muteUser']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.muteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsMuteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.muteUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsMuteUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.muteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.muteUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.muteUser']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.muteUser']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsMuteUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsUnmuteUserMutationKey() {
  return ['api', '/api/v1/rooms.unmuteUser', 'POST'] as const
}

export function getPostApiV1RoomsUnmuteUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.unmuteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.unmuteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.unmuteUser']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.unmuteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsUnmuteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.unmuteUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsUnmuteUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.unmuteUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.unmuteUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.unmuteUser']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.unmuteUser']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsUnmuteUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsCreateDiscussionMutationKey() {
  return ['api', '/api/v1/rooms.createDiscussion', 'POST'] as const
}

export function getPostApiV1RoomsCreateDiscussionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.createDiscussion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.createDiscussion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.createDiscussion']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.createDiscussion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsCreateDiscussionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.createDiscussion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsCreateDiscussion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.createDiscussion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.createDiscussion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.createDiscussion']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.createDiscussion']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsCreateDiscussionMutationOptions<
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

export function getApiV1RoomsImagesQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.images', keyArgs] as const
}

export function getApiV1RoomsImagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.images']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.images'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsImages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.images']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.images'].get({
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

export function getApiV1AuditRoomsMembersQueryKey(
  options: Parameters<(typeof client.api.v1.audit)['rooms.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/audit/rooms.members', keyArgs] as const
}

export function getApiV1AuditRoomsMembersQueryOptions(
  options: Parameters<(typeof client.api.v1.audit)['rooms.members']['get']>[0],
) {
  return {
    queryKey: getApiV1AuditRoomsMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.audit['rooms.members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AuditRoomsMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.audit)['rooms.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.audit)['rooms.members']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.audit)['rooms.members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.audit)['rooms.members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AuditRoomsMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.audit)['rooms.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AuditRoomsMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.audit['rooms.members'].get({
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

export function getApiV1RoomsMembersOrderedByRoleQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.membersOrderedByRole', keyArgs] as const
}

export function getApiV1RoomsMembersOrderedByRoleQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsMembersOrderedByRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.membersOrderedByRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsMembersOrderedByRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsMembersOrderedByRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.membersOrderedByRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsMembersOrderedByRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.membersOrderedByRole'].get({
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

export function getPostApiV1TeamsCreateMutationKey() {
  return ['api', '/api/v1/teams.create', 'POST'] as const
}

export function getPostApiV1TeamsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.create']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TeamsListAllQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.listAll']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.listAll', keyArgs] as const
}

export function getApiV1TeamsListAllQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.listAll']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsListAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.listAll'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsListAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listAll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listAll']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listAll']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listAll']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsListAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.listAll']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsListAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.listAll'].get({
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

export function getApiV1TeamsListQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.list', keyArgs] as const
}

export function getApiV1TeamsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.list']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['teams.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.list'].get({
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

export function getApiV1TeamsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.info', keyArgs] as const
}

export function getApiV1TeamsInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.info']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['teams.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.info'].get({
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

export function getPostApiV1TeamsUpdateMutationKey() {
  return ['api', '/api/v1/teams.update', 'POST'] as const
}

export function getPostApiV1TeamsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.update']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TeamsAddMembersMutationKey() {
  return ['api', '/api/v1/teams.addMembers', 'POST'] as const
}

export function getPostApiV1TeamsAddMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.addMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.addMembers']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.addMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsAddMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.addMembers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsAddMembers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.addMembers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.addMembers']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.addMembers']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsAddMembersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TeamsUpdateMemberMutationKey() {
  return ['api', '/api/v1/teams.updateMember', 'POST'] as const
}

export function getPostApiV1TeamsUpdateMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.updateMember']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.updateMember']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.updateMember']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.updateMember']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsUpdateMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.updateMember'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsUpdateMember<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.updateMember']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.updateMember']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.updateMember']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.updateMember']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsUpdateMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TeamsMembersQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.members', keyArgs] as const
}

export function getApiV1TeamsMembersQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.members']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.members']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.members'].get({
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

export function getPostApiV1TeamsLeaveMutationKey() {
  return ['api', '/api/v1/teams.leave', 'POST'] as const
}

export function getPostApiV1TeamsLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.leave']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.leave'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.leave']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.leave']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsLeaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TeamsRemoveMemberMutationKey() {
  return ['api', '/api/v1/teams.removeMember', 'POST'] as const
}

export function getPostApiV1TeamsRemoveMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.removeMember']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.removeMember']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.removeMember']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.removeMember']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsRemoveMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.removeMember'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsRemoveMember<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.removeMember']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.removeMember']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.removeMember']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.removeMember']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsRemoveMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TeamsDeleteMutationKey() {
  return ['api', '/api/v1/teams.delete', 'POST'] as const
}

export function getPostApiV1TeamsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TeamsAutocompleteQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.autocomplete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.autocomplete', keyArgs] as const
}

export function getApiV1TeamsAutocompleteQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.autocomplete']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.autocomplete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsAutocomplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.autocomplete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.autocomplete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.autocomplete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.autocomplete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.autocomplete'].get({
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

export function getPostApiV1TeamsConvertToChannelMutationKey() {
  return ['api', '/api/v1/teams.convertToChannel', 'POST'] as const
}

export function getPostApiV1TeamsConvertToChannelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.convertToChannel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.convertToChannel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.convertToChannel']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.convertToChannel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsConvertToChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.convertToChannel'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsConvertToChannel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.convertToChannel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.convertToChannel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.convertToChannel']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.convertToChannel']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsConvertToChannelMutationOptions<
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

export function getPostApiV1TeamsAddRoomsMutationKey() {
  return ['api', '/api/v1/teams.addRooms', 'POST'] as const
}

export function getPostApiV1TeamsAddRoomsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.addRooms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.addRooms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.addRooms']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.addRooms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsAddRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.addRooms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsAddRooms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.addRooms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.addRooms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.addRooms']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.addRooms']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsAddRoomsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TeamsRemoveRoomMutationKey() {
  return ['api', '/api/v1/teams.removeRoom', 'POST'] as const
}

export function getPostApiV1TeamsRemoveRoomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.removeRoom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.removeRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.removeRoom']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.removeRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsRemoveRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.removeRoom'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsRemoveRoom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.removeRoom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.removeRoom']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.removeRoom']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.removeRoom']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsRemoveRoomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TeamsUpdateRoomMutationKey() {
  return ['api', '/api/v1/teams.updateRoom', 'POST'] as const
}

export function getPostApiV1TeamsUpdateRoomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.updateRoom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['teams.updateRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['teams.updateRoom']['post']>[0]
      options: Parameters<(typeof client.api.v1)['teams.updateRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TeamsUpdateRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['teams.updateRoom'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TeamsUpdateRoom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.updateRoom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.updateRoom']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['teams.updateRoom']['post']>[0]
            options: Parameters<(typeof client.api.v1)['teams.updateRoom']['post']>[1]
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
  const mutationDefaults = getPostApiV1TeamsUpdateRoomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TeamsListRoomsQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.listRooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.listRooms', keyArgs] as const
}

export function getApiV1TeamsListRoomsQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.listRooms']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsListRoomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.listRooms'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsListRooms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listRooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listRooms']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listRooms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listRooms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsListRoomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.listRooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsListRoomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.listRooms'].get({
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

export function getApiV1TeamsListRoomsOfUserQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.listRoomsOfUser', keyArgs] as const
}

export function getApiV1TeamsListRoomsOfUserQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsListRoomsOfUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.listRoomsOfUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsListRoomsOfUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsListRoomsOfUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.listRoomsOfUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsListRoomsOfUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.listRoomsOfUser'].get({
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

export function getApiV1TeamsListChildrenQueryKey(
  options: Parameters<(typeof client.api.v1)['teams.listChildren']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/teams.listChildren', keyArgs] as const
}

export function getApiV1TeamsListChildrenQueryOptions(
  options: Parameters<(typeof client.api.v1)['teams.listChildren']['get']>[0],
) {
  return {
    queryKey: getApiV1TeamsListChildrenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['teams.listChildren'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TeamsListChildren<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listChildren']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['teams.listChildren']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listChildren']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['teams.listChildren']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TeamsListChildrenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['teams.listChildren']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TeamsListChildrenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['teams.listChildren'].get({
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

export function getApiV1GroupsOnlineQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.online']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.online', keyArgs] as const
}

export function getApiV1GroupsOnlineQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.online']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsOnlineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.online'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsOnline<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.online']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.online']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.online']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.online']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsOnlineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.online']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsOnlineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.online'].get({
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

export function getApiV1GroupsGetIntegrationsQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.getIntegrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.getIntegrations', keyArgs] as const
}

export function getApiV1GroupsGetIntegrationsQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.getIntegrations']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsGetIntegrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.getIntegrations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsGetIntegrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.getIntegrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.getIntegrations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.getIntegrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.getIntegrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsGetIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.getIntegrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsGetIntegrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.getIntegrations'].get({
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

export function getPostApiV1GroupsAddAllMutationKey() {
  return ['api', '/api/v1/groups.addAll', 'POST'] as const
}

export function getPostApiV1GroupsAddAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addAll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.addAll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.addAll']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.addAll']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsAddAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.addAll'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsAddAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addAll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.addAll']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.addAll']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.addAll']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsAddAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsAddLeaderMutationKey() {
  return ['api', '/api/v1/groups.addLeader', 'POST'] as const
}

export function getPostApiV1GroupsAddLeaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.addLeader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.addLeader']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.addLeader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsAddLeaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.addLeader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsAddLeader<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.addLeader']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.addLeader']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.addLeader']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsAddLeaderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsAddModeratorMutationKey() {
  return ['api', '/api/v1/groups.addModerator', 'POST'] as const
}

export function getPostApiV1GroupsAddModeratorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.addModerator']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.addModerator']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.addModerator']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsAddModeratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.addModerator'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsAddModerator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.addModerator']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.addModerator']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.addModerator']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsAddModeratorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsAddOwnerMutationKey() {
  return ['api', '/api/v1/groups.addOwner', 'POST'] as const
}

export function getPostApiV1GroupsAddOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.addOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.addOwner']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.addOwner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsAddOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.addOwner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsAddOwner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.addOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.addOwner']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.addOwner']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.addOwner']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsAddOwnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsArchiveMutationKey() {
  return ['api', '/api/v1/groups.archive', 'POST'] as const
}

export function getPostApiV1GroupsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.archive']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.archive']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.archive']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsCloseMutationKey() {
  return ['api', '/api/v1/groups.close', 'POST'] as const
}

export function getPostApiV1GroupsCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.close']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.close'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsClose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.close']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.close']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.close']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsCloseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupsCountersQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.counters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.counters', keyArgs] as const
}

export function getApiV1GroupsCountersQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.counters']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsCountersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.counters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsCounters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.counters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.counters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.counters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsCountersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.counters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsCountersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.counters'].get({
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

export function getPostApiV1GroupsCreateMutationKey() {
  return ['api', '/api/v1/groups.create', 'POST'] as const
}

export function getPostApiV1GroupsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.create']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsDeleteMutationKey() {
  return ['api', '/api/v1/groups.delete', 'POST'] as const
}

export function getPostApiV1GroupsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupsHistoryQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.history', keyArgs] as const
}

export function getApiV1GroupsHistoryQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.history']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.history'].get({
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

export function getApiV1GroupsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.info', keyArgs] as const
}

export function getApiV1GroupsInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.info']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.info'].get({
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

export function getPostApiV1GroupsInviteMutationKey() {
  return ['api', '/api/v1/groups.invite', 'POST'] as const
}

export function getPostApiV1GroupsInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.invite']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.invite']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.invite']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsKickMutationKey() {
  return ['api', '/api/v1/groups.kick', 'POST'] as const
}

export function getPostApiV1GroupsKickMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.kick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.kick']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.kick']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.kick']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsKickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.kick'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsKick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.kick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.kick']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.kick']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.kick']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsKickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsLeaveMutationKey() {
  return ['api', '/api/v1/groups.leave', 'POST'] as const
}

export function getPostApiV1GroupsLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.leave']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.leave'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.leave']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.leave']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsLeaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupsListAllQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.listAll']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.listAll', keyArgs] as const
}

export function getApiV1GroupsListAllQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.listAll']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsListAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.listAll'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsListAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.listAll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.listAll']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.listAll']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.listAll']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsListAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.listAll']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsListAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.listAll'].get({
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

export function getApiV1GroupsListQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.list', keyArgs] as const
}

export function getApiV1GroupsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.list']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.list'].get({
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

export function getApiV1GroupsMembersQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.members', keyArgs] as const
}

export function getApiV1GroupsMembersQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.members']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.members']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.members'].get({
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

export function getApiV1GroupsMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.messages', keyArgs] as const
}

export function getApiV1GroupsMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.messages']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.messages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.messages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.messages'].get({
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

export function getApiV1GroupsModeratorsQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.moderators', keyArgs] as const
}

export function getApiV1GroupsModeratorsQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.moderators']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsModeratorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.moderators'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsModerators<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.moderators']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.moderators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.moderators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsModeratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.moderators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsModeratorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.moderators'].get({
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

export function getPostApiV1GroupsOpenMutationKey() {
  return ['api', '/api/v1/groups.open', 'POST'] as const
}

export function getPostApiV1GroupsOpenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.open']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.open']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.open']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.open'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsOpen<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.open']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.open']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.open']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsRemoveLeaderMutationKey() {
  return ['api', '/api/v1/groups.removeLeader', 'POST'] as const
}

export function getPostApiV1GroupsRemoveLeaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.removeLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.removeLeader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.removeLeader']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.removeLeader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsRemoveLeaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.removeLeader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsRemoveLeader<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.removeLeader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.removeLeader']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.removeLeader']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.removeLeader']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsRemoveLeaderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsRemoveModeratorMutationKey() {
  return ['api', '/api/v1/groups.removeModerator', 'POST'] as const
}

export function getPostApiV1GroupsRemoveModeratorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.removeModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.removeModerator']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.removeModerator']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.removeModerator']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsRemoveModeratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.removeModerator'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsRemoveModerator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.removeModerator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.removeModerator']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.removeModerator']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.removeModerator']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsRemoveModeratorMutationOptions<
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

export function getPostApiV1GroupsRemoveOwnerMutationKey() {
  return ['api', '/api/v1/groups.removeOwner', 'POST'] as const
}

export function getPostApiV1GroupsRemoveOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.removeOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.removeOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.removeOwner']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.removeOwner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsRemoveOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.removeOwner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsRemoveOwner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.removeOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.removeOwner']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.removeOwner']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.removeOwner']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsRemoveOwnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsRenameMutationKey() {
  return ['api', '/api/v1/groups.rename', 'POST'] as const
}

export function getPostApiV1GroupsRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.rename']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.rename'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.rename']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.rename']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.rename']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsRenameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsSetAnnouncementMutationKey() {
  return ['api', '/api/v1/groups.setAnnouncement', 'POST'] as const
}

export function getPostApiV1GroupsSetAnnouncementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setAnnouncement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setAnnouncement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setAnnouncement']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setAnnouncement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetAnnouncementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setAnnouncement'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetAnnouncement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setAnnouncement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setAnnouncement']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setAnnouncement']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setAnnouncement']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetAnnouncementMutationOptions<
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

export function getPostApiV1GroupsSetCustomFieldsMutationKey() {
  return ['api', '/api/v1/groups.setCustomFields', 'POST'] as const
}

export function getPostApiV1GroupsSetCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setCustomFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setCustomFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setCustomFields']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setCustomFields']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setCustomFields'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetCustomFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setCustomFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setCustomFields']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setCustomFields']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setCustomFields']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetCustomFieldsMutationOptions<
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

export function getPostApiV1GroupsSetDescriptionMutationKey() {
  return ['api', '/api/v1/groups.setDescription', 'POST'] as const
}

export function getPostApiV1GroupsSetDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setDescription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setDescription']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setDescription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setDescription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetDescription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setDescription']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setDescription']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setDescription']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetDescriptionMutationOptions<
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

export function getPostApiV1GroupsSetPurposeMutationKey() {
  return ['api', '/api/v1/groups.setPurpose', 'POST'] as const
}

export function getPostApiV1GroupsSetPurposeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setPurpose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setPurpose']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setPurpose']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setPurpose']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetPurposeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setPurpose'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetPurpose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setPurpose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setPurpose']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setPurpose']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setPurpose']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetPurposeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsSetReadOnlyMutationKey() {
  return ['api', '/api/v1/groups.setReadOnly', 'POST'] as const
}

export function getPostApiV1GroupsSetReadOnlyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setReadOnly']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setReadOnly']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setReadOnly']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setReadOnly']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetReadOnlyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setReadOnly'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetReadOnly<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setReadOnly']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setReadOnly']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setReadOnly']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setReadOnly']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetReadOnlyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsSetTopicMutationKey() {
  return ['api', '/api/v1/groups.setTopic', 'POST'] as const
}

export function getPostApiV1GroupsSetTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setTopic']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setTopic']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setTopic']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setTopic']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsSetTypeMutationKey() {
  return ['api', '/api/v1/groups.setType', 'POST'] as const
}

export function getPostApiV1GroupsSetTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setType']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setType']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setType']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsUnarchiveMutationKey() {
  return ['api', '/api/v1/groups.unarchive', 'POST'] as const
}

export function getPostApiV1GroupsUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.unarchive']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.unarchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.unarchive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsUnarchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.unarchive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.unarchive']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.unarchive']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsUnarchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupsFilesQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.files', keyArgs] as const
}

export function getApiV1GroupsFilesQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.files']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.files'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.files']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.files'].get({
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

export function getPostApiV1GroupsSetEncryptedMutationKey() {
  return ['api', '/api/v1/groups.setEncrypted', 'POST'] as const
}

export function getPostApiV1GroupsSetEncryptedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setEncrypted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.setEncrypted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.setEncrypted']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.setEncrypted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsSetEncryptedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.setEncrypted'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsSetEncrypted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.setEncrypted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.setEncrypted']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.setEncrypted']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.setEncrypted']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsSetEncryptedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupsConvertToTeamMutationKey() {
  return ['api', '/api/v1/groups.convertToTeam', 'POST'] as const
}

export function getPostApiV1GroupsConvertToTeamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.convertToTeam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['groups.convertToTeam']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['groups.convertToTeam']['post']>[0]
      options: Parameters<(typeof client.api.v1)['groups.convertToTeam']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsConvertToTeamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['groups.convertToTeam'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupsConvertToTeam<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.convertToTeam']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.convertToTeam']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['groups.convertToTeam']['post']>[0]
            options: Parameters<(typeof client.api.v1)['groups.convertToTeam']['post']>[1]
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
  const mutationDefaults = getPostApiV1GroupsConvertToTeamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupsRolesQueryKey(
  options: Parameters<(typeof client.api.v1)['groups.roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups.roles', keyArgs] as const
}

export function getApiV1GroupsRolesQueryOptions(
  options: Parameters<(typeof client.api.v1)['groups.roles']['get']>[0],
) {
  return {
    queryKey: getApiV1GroupsRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['groups.roles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupsRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['groups.roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['groups.roles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['groups.roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupsRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['groups.roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupsRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['groups.roles'].get({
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

export function getApiV1DirectoryQueryKey(
  options: Parameters<typeof client.api.v1.directory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/directory', keyArgs] as const
}

export function getApiV1DirectoryQueryOptions(
  options: Parameters<typeof client.api.v1.directory.get>[0],
) {
  return {
    queryKey: getApiV1DirectoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.directory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Directory<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.directory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.directory.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1DirectoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.directory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DirectoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.directory.get({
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

export function getPostApiV1RoomsOpenMutationKey() {
  return ['api', '/api/v1/rooms.open', 'POST'] as const
}

export function getPostApiV1RoomsOpenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.open']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.open']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.open']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.open'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsOpen<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.open']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.open']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.open']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsHideMutationKey() {
  return ['api', '/api/v1/rooms.hide', 'POST'] as const
}

export function getPostApiV1RoomsHideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['rooms.hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['rooms.hide']['post']>[0]
      options: Parameters<(typeof client.api.v1)['rooms.hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.hide'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsHide<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.hide']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['rooms.hide']['post']>[0]
            options: Parameters<(typeof client.api.v1)['rooms.hide']['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsHideMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1FindOrCreateInviteMutationKey() {
  return ['api', '/api/v1/findOrCreateInvite', 'POST'] as const
}

export function getPostApiV1FindOrCreateInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.findOrCreateInvite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.findOrCreateInvite.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.findOrCreateInvite.post>[0]
      options: Parameters<typeof client.api.v1.findOrCreateInvite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FindOrCreateInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.findOrCreateInvite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1FindOrCreateInvite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.findOrCreateInvite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.findOrCreateInvite.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.findOrCreateInvite.post>[0]
            options: Parameters<typeof client.api.v1.findOrCreateInvite.post>[1]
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
  const mutationDefaults = getPostApiV1FindOrCreateInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RoomsRolesQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.roles', keyArgs] as const
}

export function getApiV1RoomsRolesQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.roles']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.roles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.roles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.roles'].get({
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

export function getApiV1RoomsIsMemberQueryKey(
  options: Parameters<(typeof client.api.v1)['rooms.isMember']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.isMember', keyArgs] as const
}

export function getApiV1RoomsIsMemberQueryOptions(
  options: Parameters<(typeof client.api.v1)['rooms.isMember']['get']>[0],
) {
  return {
    queryKey: getApiV1RoomsIsMemberQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['rooms.isMember'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsIsMember<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.isMember']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['rooms.isMember']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.isMember']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['rooms.isMember']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsIsMemberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['rooms.isMember']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsIsMemberQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['rooms.isMember'].get({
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

export function getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQueryKey(
  options: Parameters<
    (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination', keyArgs] as const
}

export function getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQueryOptions(
  options: Parameters<
    (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
  >[0],
) {
  return {
    queryKey: getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1[
        'rooms.autocomplete.channelAndPrivate.withPagination'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoomsAutocompleteChannelAndPrivateWithPagination<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1)['rooms.autocomplete.channelAndPrivate.withPagination']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1[
          'rooms.autocomplete.channelAndPrivate.withPagination'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1RoomsMediaRidMutationKey() {
  return ['api', '/api/v1/rooms.media/{rid}', 'POST'] as const
}

export function getPostApiV1RoomsMediaRidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['rooms.media']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsMediaRidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.media'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsMediaRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['rooms.media']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>[0]
            options: Parameters<ReturnType<(typeof client.api.v1)['rooms.media']>['post']>[1]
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
  const mutationDefaults = getPostApiV1RoomsMediaRidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RoomsMediaConfirmRidFileIdMutationKey() {
  return ['api', '/api/v1/rooms.mediaConfirm/{rid}/{fileId}', 'POST'] as const
}

export function getPostApiV1RoomsMediaConfirmRidFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['rooms.mediaConfirm']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RoomsMediaConfirmRidFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['rooms.mediaConfirm'](toValue(params))(
        toValue(params2),
      ).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RoomsMediaConfirmRidFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['rooms.mediaConfirm']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.api.v1)['rooms.mediaConfirm']>>['post']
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
  const mutationDefaults = getPostApiV1RoomsMediaConfirmRidFileIdMutationOptions<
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

export function getPostApiV1UploadsDeleteMutationKey() {
  return ['api', '/api/v1/uploads.delete', 'POST'] as const
}

export function getPostApiV1UploadsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['uploads.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['uploads.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['uploads.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['uploads.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UploadsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['uploads.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UploadsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['uploads.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['uploads.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['uploads.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['uploads.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1UploadsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ListInvitesQueryKey() {
  return ['api', '/api/v1/listInvites'] as const
}

export function getApiV1ListInvitesQueryOptions(
  options?: Parameters<typeof client.api.v1.listInvites.get>[0],
) {
  return {
    queryKey: getApiV1ListInvitesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.listInvites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ListInvites<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.listInvites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.listInvites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.listInvites.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.listInvites.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ListInvitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.listInvites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ListInvitesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.listInvites.get({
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

export function getDeleteApiV1RemoveInviteIdMutationKey() {
  return ['api', '/api/v1/removeInvite/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1RemoveInviteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.removeInvite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.removeInvite>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.removeInvite>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.removeInvite>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.removeInvite>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RemoveInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .removeInvite(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RemoveInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.removeInvite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.removeInvite>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.removeInvite>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.removeInvite>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.removeInvite>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1RemoveInviteIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1UseInviteTokenMutationKey() {
  return ['api', '/api/v1/useInviteToken', 'POST'] as const
}

export function getPostApiV1UseInviteTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.useInviteToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.useInviteToken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.useInviteToken.post>[0]
      options: Parameters<typeof client.api.v1.useInviteToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UseInviteTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.useInviteToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UseInviteToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.useInviteToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.useInviteToken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.useInviteToken.post>[0]
            options: Parameters<typeof client.api.v1.useInviteToken.post>[1]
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
  const mutationDefaults = getPostApiV1UseInviteTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1AbacRoomsRidAttributesMutationKey() {
  return ['api', '/api/v1/abac/rooms/:rid/attributes', 'POST'] as const
}

export function getPostApiV1AbacRoomsRidAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbacRoomsRidAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .rooms(toValue(params))
        .attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AbacRoomsRidAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.abac.rooms>['attributes']['post']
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
  const mutationDefaults = getPostApiV1AbacRoomsRidAttributesMutationOptions<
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

export function getDeleteApiV1AbacRoomsRidAttributesMutationKey() {
  return ['api', '/api/v1/abac/rooms/:rid/attributes', 'DELETE'] as const
}

export function getDeleteApiV1AbacRoomsRidAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AbacRoomsRidAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .rooms(toValue(params))
        .attributes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AbacRoomsRidAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.abac.rooms>['attributes']['delete']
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
  const mutationDefaults = getDeleteApiV1AbacRoomsRidAttributesMutationOptions<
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

export function getPutApiV1AbacRoomsRidAttributesKeyMutationKey() {
  return ['api', '/api/v1/abac/rooms/:rid/attributes/:key', 'PUT'] as const
}

export function getPutApiV1AbacRoomsRidAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AbacRoomsRidAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .rooms(toValue(params))
        .attributes(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AbacRoomsRidAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['put']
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
  const mutationDefaults = getPutApiV1AbacRoomsRidAttributesKeyMutationOptions<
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

export function getPostApiV1AbacRoomsRidAttributesKeyMutationKey() {
  return ['api', '/api/v1/abac/rooms/:rid/attributes/:key', 'POST'] as const
}

export function getPostApiV1AbacRoomsRidAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbacRoomsRidAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .rooms(toValue(params))
        .attributes(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AbacRoomsRidAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['post']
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
  const mutationDefaults = getPostApiV1AbacRoomsRidAttributesKeyMutationOptions<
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

export function getDeleteApiV1AbacRoomsRidAttributesKeyMutationKey() {
  return ['api', '/api/v1/abac/rooms/:rid/attributes/:key', 'DELETE'] as const
}

export function getDeleteApiV1AbacRoomsRidAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AbacRoomsRidAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .rooms(toValue(params))
        .attributes(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AbacRoomsRidAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.rooms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abac.rooms>['attributes']>['delete']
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
  const mutationDefaults = getDeleteApiV1AbacRoomsRidAttributesKeyMutationOptions<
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

export function getApiV1AbacAttributesQueryKey(
  options: Parameters<typeof client.api.v1.abac.attributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/abac/attributes', keyArgs] as const
}

export function getApiV1AbacAttributesQueryOptions(
  options: Parameters<typeof client.api.v1.abac.attributes.get>[0],
) {
  return {
    queryKey: getApiV1AbacAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac.attributes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.abac.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.attributes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.attributes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.abac.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AbacAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac.attributes.get({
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

export function getPostApiV1AbacAttributesMutationKey() {
  return ['api', '/api/v1/abac/attributes', 'POST'] as const
}

export function getPostApiV1AbacAttributesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.abac.attributes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.abac.attributes.post>[0]
      options: Parameters<typeof client.api.v1.abac.attributes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbacAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac.attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AbacAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.attributes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.abac.attributes.post>[0]
            options: Parameters<typeof client.api.v1.abac.attributes.post>[1]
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
  const mutationDefaults = getPostApiV1AbacAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1AbacUsersSyncMutationKey() {
  return ['api', '/api/v1/abac/users/sync', 'POST'] as const
}

export function getPostApiV1AbacUsersSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.users.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.abac.users.sync.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.abac.users.sync.post>[0]
      options: Parameters<typeof client.api.v1.abac.users.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbacUsersSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac.users.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AbacUsersSync<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.users.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.users.sync.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.abac.users.sync.post>[0]
            options: Parameters<typeof client.api.v1.abac.users.sync.post>[1]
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
  const mutationDefaults = getPostApiV1AbacUsersSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AbacAttributesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
) {
  return ['api', '/api/v1/abac/attributes/:_id', toValue(params)] as const
}

export function getApiV1AbacAttributesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AbacAttributesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac
        .attributes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacAttributesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AbacAttributesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac
          .attributes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AbacAttributesIdMutationKey() {
  return ['api', '/api/v1/abac/attributes/:_id', 'PUT'] as const
}

export function getPutApiV1AbacAttributesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AbacAttributesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .attributes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AbacAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['put']>[1]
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
  const mutationDefaults = getPutApiV1AbacAttributesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1AbacAttributesIdMutationKey() {
  return ['api', '/api/v1/abac/attributes/:_id', 'DELETE'] as const
}

export function getDeleteApiV1AbacAttributesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AbacAttributesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac
        .attributes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AbacAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1AbacAttributesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AbacAttributesKeyIsInUseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
) {
  return ['api', '/api/v1/abac/attributes/:key/is-in-use', toValue(params)] as const
}

export function getApiV1AbacAttributesKeyIsInUseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['is-in-use']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AbacAttributesKeyIsInUseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac
        .attributes(toValue(params))
        ['is-in-use'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacAttributesKeyIsInUse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['is-in-use']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['is-in-use']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.abac.attributes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['is-in-use']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.abac.attributes>['is-in-use']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacAttributesKeyIsInUseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.abac.attributes>['is-in-use']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AbacAttributesKeyIsInUseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac
          .attributes(toValue(params))
          ['is-in-use'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1AbacAttributesListKeysQueryKey() {
  return ['api', '/api/v1/abac/attributes.listKeys'] as const
}

export function getApiV1AbacAttributesListKeysQueryOptions(
  options: Parameters<(typeof client.api.v1.abac)['attributes.listKeys']['get']>[0],
) {
  return {
    queryKey: getApiV1AbacAttributesListKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac['attributes.listKeys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacAttributesListKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listKeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacAttributesListKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.abac)['attributes.listKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AbacAttributesListKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac['attributes.listKeys'].get({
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

export function getApiV1AbacAttributesListAssignableQueryKey(
  options: Parameters<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/abac/attributes.listAssignable', keyArgs] as const
}

export function getApiV1AbacAttributesListAssignableQueryOptions(
  options: Parameters<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>[0],
) {
  return {
    queryKey: getApiV1AbacAttributesListAssignableQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac['attributes.listAssignable'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacAttributesListAssignable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacAttributesListAssignableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.abac)['attributes.listAssignable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AbacAttributesListAssignableQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac['attributes.listAssignable'].get({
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

export function getApiV1AbacRoomsQueryKey(
  options: Parameters<typeof client.api.v1.abac.rooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/abac/rooms', keyArgs] as const
}

export function getApiV1AbacRoomsQueryOptions(
  options: Parameters<typeof client.api.v1.abac.rooms.get>[0],
) {
  return {
    queryKey: getApiV1AbacRoomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac.rooms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacRooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.abac.rooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.rooms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.rooms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.rooms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacRoomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.abac.rooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AbacRoomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac.rooms.get({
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

export function getPostApiV1AbacRoomsEvaluateMembershipMutationKey() {
  return ['api', '/api/v1/abac/rooms.evaluateMembership', 'POST'] as const
}

export function getPostApiV1AbacRoomsEvaluateMembershipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>[0]
      options: Parameters<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbacRoomsEvaluateMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abac['rooms.evaluateMembership'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AbacRoomsEvaluateMembership<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>[0]
            options: Parameters<(typeof client.api.v1.abac)['rooms.evaluateMembership']['post']>[1]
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
  const mutationDefaults = getPostApiV1AbacRoomsEvaluateMembershipMutationOptions<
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

export function getApiV1AbacAuditQueryKey(
  options: Parameters<typeof client.api.v1.abac.audit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/abac/audit', keyArgs] as const
}

export function getApiV1AbacAuditQueryOptions(
  options: Parameters<typeof client.api.v1.abac.audit.get>[0],
) {
  return {
    queryKey: getApiV1AbacAuditQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac.audit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacAudit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.abac.audit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.audit.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.audit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.audit.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacAuditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.abac.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AbacAuditQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac.audit.get({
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

export function getApiV1AbacPdpHealthQueryKey() {
  return ['api', '/api/v1/abac/pdp/health'] as const
}

export function getApiV1AbacPdpHealthQueryOptions(
  options: Parameters<typeof client.api.v1.abac.pdp.health.get>[0],
) {
  return {
    queryKey: getApiV1AbacPdpHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.abac.pdp.health.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AbacPdpHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.abac.pdp.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abac.pdp.health.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.pdp.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.abac.pdp.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AbacPdpHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.abac.pdp.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AbacPdpHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.abac.pdp.health.get({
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

export function getApiV1SubscriptionsGetQueryKey(
  options: Parameters<(typeof client.api.v1)['subscriptions.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions.get', keyArgs] as const
}

export function getApiV1SubscriptionsGetQueryOptions(
  options: Parameters<(typeof client.api.v1)['subscriptions.get']['get']>[0],
) {
  return {
    queryKey: getApiV1SubscriptionsGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['subscriptions.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['subscriptions.get']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['subscriptions.get']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['subscriptions.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SubscriptionsGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['subscriptions.get'].get({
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

export function getApiV1SubscriptionsGetOneQueryKey(
  options: Parameters<(typeof client.api.v1)['subscriptions.getOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions.getOne', keyArgs] as const
}

export function getApiV1SubscriptionsGetOneQueryOptions(
  options: Parameters<(typeof client.api.v1)['subscriptions.getOne']['get']>[0],
) {
  return {
    queryKey: getApiV1SubscriptionsGetOneQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['subscriptions.getOne'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsGetOne<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.getOne']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['subscriptions.getOne']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['subscriptions.getOne']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsGetOneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['subscriptions.getOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SubscriptionsGetOneQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['subscriptions.getOne'].get({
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

export function getPostApiV1SubscriptionsReadMutationKey() {
  return ['api', '/api/v1/subscriptions.read', 'POST'] as const
}

export function getPostApiV1SubscriptionsReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['subscriptions.read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['subscriptions.read']['post']>[0]
      options: Parameters<(typeof client.api.v1)['subscriptions.read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['subscriptions.read'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsRead<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['subscriptions.read']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['subscriptions.read']['post']>[0]
            options: Parameters<(typeof client.api.v1)['subscriptions.read']['post']>[1]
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
  const mutationDefaults = getPostApiV1SubscriptionsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsUnreadMutationKey() {
  return ['api', '/api/v1/subscriptions.unread', 'POST'] as const
}

export function getPostApiV1SubscriptionsUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['subscriptions.unread']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['subscriptions.unread']['post']>[0]
      options: Parameters<(typeof client.api.v1)['subscriptions.unread']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['subscriptions.unread'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsUnread<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['subscriptions.unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['subscriptions.unread']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['subscriptions.unread']['post']>[0]
            options: Parameters<(typeof client.api.v1)['subscriptions.unread']['post']>[1]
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
  const mutationDefaults = getPostApiV1SubscriptionsUnreadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
