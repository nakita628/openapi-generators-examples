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

export function getApiV1EmojiCustomAllQueryKey(
  options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/emoji-custom.all', keyArgs] as const
}

export function getApiV1EmojiCustomAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmojiCustomAllQueryKey>
  >({
    queryKey: getApiV1EmojiCustomAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['emoji-custom.all'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmojiCustomAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmojiCustomAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1EmojiCustomAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1EmojiCustomAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmojiCustomAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['emoji-custom.all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1EmojiCustomAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1EmojiCustomCreateMutationKey() {
  return ['api', '/api/v1/emoji-custom.create', 'POST'] as const
}

export function getPostApiV1EmojiCustomCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmojiCustomCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['emoji-custom.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmojiCustomCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[0]
          options: Parameters<(typeof client.api.v1)['emoji-custom.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EmojiCustomCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1EmojiCustomDeleteMutationKey() {
  return ['api', '/api/v1/emoji-custom.delete', 'POST'] as const
}

export function getPostApiV1EmojiCustomDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmojiCustomDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['emoji-custom.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmojiCustomDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1)['emoji-custom.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EmojiCustomDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EmojiCustomListQueryKey(
  options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/emoji-custom.list', keyArgs] as const
}

export function getApiV1EmojiCustomListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmojiCustomListQueryKey>
  >({
    queryKey: getApiV1EmojiCustomListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['emoji-custom.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmojiCustomList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmojiCustomListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1EmojiCustomListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1EmojiCustomList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmojiCustomListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['emoji-custom.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1EmojiCustomListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1EmojiCustomUpdateMutationKey() {
  return ['api', '/api/v1/emoji-custom.update', 'POST'] as const
}

export function getPostApiV1EmojiCustomUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmojiCustomUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['emoji-custom.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmojiCustomUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['emoji-custom.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[0]
          options: Parameters<(typeof client.api.v1)['emoji-custom.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EmojiCustomUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomSoundsListQueryKey(
  options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/custom-sounds.list', keyArgs] as const
}

export function getApiV1CustomSoundsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomSoundsListQueryKey>
  >({
    queryKey: getApiV1CustomSoundsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['custom-sounds.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CustomSoundsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomSoundsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CustomSoundsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CustomSoundsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomSoundsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['custom-sounds.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CustomSoundsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1CustomSoundsCreateMutationKey() {
  return ['api', '/api/v1/custom-sounds.create', 'POST'] as const
}

export function getPostApiV1CustomSoundsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomSoundsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-sounds.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomSoundsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[0]
          options: Parameters<(typeof client.api.v1)['custom-sounds.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CustomSoundsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CustomSoundsUpdateMutationKey() {
  return ['api', '/api/v1/custom-sounds.update', 'POST'] as const
}

export function getPostApiV1CustomSoundsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomSoundsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-sounds.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomSoundsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[0]
          options: Parameters<(typeof client.api.v1)['custom-sounds.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CustomSoundsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomUserStatusListQueryKey(
  options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/custom-user-status.list', keyArgs] as const
}

export function getApiV1CustomUserStatusListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomUserStatusListQueryKey>
  >({
    queryKey: getApiV1CustomUserStatusListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['custom-user-status.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CustomUserStatusList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomUserStatusListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CustomUserStatusListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CustomUserStatusList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomUserStatusListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['custom-user-status.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CustomUserStatusListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1CustomUserStatusCreateMutationKey() {
  return ['api', '/api/v1/custom-user-status.create', 'POST'] as const
}

export function getPostApiV1CustomUserStatusCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomUserStatusCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-user-status.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomUserStatusCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[0]
          options: Parameters<(typeof client.api.v1)['custom-user-status.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CustomUserStatusCreateMutationOptions<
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

export function getPostApiV1CustomUserStatusUpdateMutationKey() {
  return ['api', '/api/v1/custom-user-status.update', 'POST'] as const
}

export function getPostApiV1CustomUserStatusUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomUserStatusUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-user-status.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomUserStatusUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[0]
          options: Parameters<(typeof client.api.v1)['custom-user-status.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CustomUserStatusUpdateMutationOptions<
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

export function getPostApiV1CustomUserStatusDeleteMutationKey() {
  return ['api', '/api/v1/custom-user-status.delete', 'POST'] as const
}

export function getPostApiV1CustomUserStatusDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomUserStatusDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-user-status.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomUserStatusDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-user-status.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1)['custom-user-status.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CustomUserStatusDeleteMutationOptions<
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

export function getPostApiV1AssetsSetAssetMutationKey() {
  return ['api', '/api/v1/assets.setAsset', 'POST'] as const
}

export function getPostApiV1AssetsSetAssetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[0]
      options: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AssetsSetAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['assets.setAsset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AssetsSetAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['assets.setAsset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[0]
          options: Parameters<(typeof client.api.v1)['assets.setAsset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AssetsSetAssetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1AssetsUnsetAssetMutationKey() {
  return ['api', '/api/v1/assets.unsetAsset', 'POST'] as const
}

export function getPostApiV1AssetsUnsetAssetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[0]
      options: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AssetsUnsetAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['assets.unsetAsset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AssetsUnsetAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['assets.unsetAsset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[0]
          options: Parameters<(typeof client.api.v1)['assets.unsetAsset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AssetsUnsetAssetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CustomSoundsDeleteMutationKey() {
  return ['api', '/api/v1/custom-sounds.delete', 'POST'] as const
}

export function getPostApiV1CustomSoundsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomSoundsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-sounds.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomSoundsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1)['custom-sounds.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CustomSoundsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomSoundsGetOneQueryKey(
  options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/custom-sounds.getOne', keyArgs] as const
}

export function getApiV1CustomSoundsGetOneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomSoundsGetOneQueryKey>
  >({
    queryKey: getApiV1CustomSoundsGetOneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['custom-sounds.getOne'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CustomSoundsGetOne<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomSoundsGetOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CustomSoundsGetOneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CustomSoundsGetOne<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['custom-sounds.getOne']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomSoundsGetOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['custom-sounds.getOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CustomSoundsGetOneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
