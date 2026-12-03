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

export function getAdminKey() {
  return ['admin'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getBackupsKey() {
  return ['backups'] as const
}

export function getBookmarksKey() {
  return ['bookmarks'] as const
}

export function getFeedsKey() {
  return ['feeds'] as const
}

export function getHighlightsKey() {
  return ['highlights'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getBookmarksQueryKey(options?: Parameters<typeof client.bookmarks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks', keyArgs] as const
}

export function getBookmarksQueryOptions(options?: Parameters<typeof client.bookmarks.get>[0]) {
  return {
    queryKey: getBookmarksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
          ReturnType<typeof getBookmarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookmarksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookmarks.get({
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

export function getPostBookmarksMutationKey() {
  return ['bookmarks', '/bookmarks', 'POST'] as const
}

export function getPostBookmarksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bookmarks.post>[0]
      options?: Parameters<typeof client.bookmarks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarks<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bookmarks.post>[0]
            options?: Parameters<typeof client.bookmarks.post>[1]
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
  const mutationDefaults = getPostBookmarksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookmarksSearchQueryKey(
  options: Parameters<typeof client.bookmarks.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/search', keyArgs] as const
}

export function getBookmarksSearchQueryOptions(
  options: Parameters<typeof client.bookmarks.search.get>[0],
) {
  return {
    queryKey: getBookmarksSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookmarks.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksSearch<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
          ReturnType<typeof getBookmarksSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bookmarks.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookmarksSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookmarks.search.get({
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

export function getBookmarksCheckUrlQueryKey(
  options: Parameters<(typeof client.bookmarks)['check-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/check-url', keyArgs] as const
}

export function getBookmarksCheckUrlQueryOptions(
  options: Parameters<(typeof client.bookmarks)['check-url']['get']>[0],
) {
  return {
    queryKey: getBookmarksCheckUrlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookmarks['check-url'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksCheckUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksCheckUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.bookmarks)['check-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookmarksCheckUrlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookmarks['check-url'].get({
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

export function getBookmarksBookmarkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/{bookmarkId}', toValue(params), keyArgs] as const
}

export function getBookmarksBookmarkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0],
) {
  return {
    queryKey: computed(() => getBookmarksBookmarkIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksBookmarkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksBookmarkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookmarksBookmarkIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookmarks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBookmarksBookmarkIdMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}', 'DELETE'] as const
}

export function getDeleteBookmarksBookmarkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookmarksBookmarkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookmarksBookmarkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['delete']>[1]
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
  const mutationDefaults = getDeleteBookmarksBookmarkIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchBookmarksBookmarkIdMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}', 'PATCH'] as const
}

export function getPatchBookmarksBookmarkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBookmarksBookmarkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBookmarksBookmarkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookmarks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['patch']>[1]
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
  const mutationDefaults = getPatchBookmarksBookmarkIdMutationOptions<TError, TOnMutateResult>(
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

export function getBookmarksBookmarkIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/{bookmarkId}/content', toValue(params), keyArgs] as const
}

export function getBookmarksBookmarkIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getBookmarksBookmarkIdContentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksBookmarkIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksBookmarkIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookmarksBookmarkIdContentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookmarks(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBookmarksBookmarkIdSummarizeMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}/summarize', 'POST'] as const
}

export function getPostBookmarksBookmarkIdSummarizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['summarize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['summarize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bookmarks>['summarize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['summarize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksBookmarkIdSummarizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).summarize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarksBookmarkIdSummarize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['summarize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['summarize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bookmarks>['summarize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['summarize']['post']>[1]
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
  const mutationDefaults = getPostBookmarksBookmarkIdSummarizeMutationOptions<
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

export function getPostBookmarksBookmarkIdTagsMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}/tags', 'POST'] as const
}

export function getPostBookmarksBookmarkIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksBookmarkIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarksBookmarkIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookmarks>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['tags']['post']>[1]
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
  const mutationDefaults = getPostBookmarksBookmarkIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBookmarksBookmarkIdTagsMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}/tags', 'DELETE'] as const
}

export function getDeleteBookmarksBookmarkIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['tags']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['tags']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookmarksBookmarkIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookmarksBookmarkIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookmarks>['tags']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['tags']['delete']>[1]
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
  const mutationDefaults = getDeleteBookmarksBookmarkIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getBookmarksBookmarkIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
) {
  return ['bookmarks', '/bookmarks/{bookmarkId}/lists', toValue(params)] as const
}

export function getBookmarksBookmarkIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => getBookmarksBookmarkIdListsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksBookmarkIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksBookmarkIdListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookmarksBookmarkIdListsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookmarks(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBookmarksBookmarkIdHighlightsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
) {
  return ['bookmarks', '/bookmarks/{bookmarkId}/highlights', toValue(params)] as const
}

export function getBookmarksBookmarkIdHighlightsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: Parameters<ReturnType<typeof client.bookmarks>['highlights']['get']>[0],
) {
  return {
    queryKey: computed(() => getBookmarksBookmarkIdHighlightsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .highlights.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookmarksBookmarkIdHighlights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookmarksBookmarkIdHighlightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['highlights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookmarksBookmarkIdHighlightsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookmarks(toValue(params))
          .highlights.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBookmarksBookmarkIdAssetsMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}/assets', 'POST'] as const
}

export function getPostBookmarksBookmarkIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookmarks>['assets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bookmarks>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarksBookmarkIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmarks(toValue(params)).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarksBookmarkIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['assets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookmarks>['assets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bookmarks>['assets']['post']>[1]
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
  const mutationDefaults = getPostBookmarksBookmarkIdAssetsMutationOptions<TError, TOnMutateResult>(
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

export function getPutBookmarksBookmarkIdAssetsAssetIdMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}/assets/{assetId}', 'PUT'] as const
}

export function getPutBookmarksBookmarkIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bookmarks>['assets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBookmarksBookmarkIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .assets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBookmarksBookmarkIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bookmarks>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']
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
  const mutationDefaults = getPutBookmarksBookmarkIdAssetsAssetIdMutationOptions<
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

export function getDeleteBookmarksBookmarkIdAssetsAssetIdMutationKey() {
  return ['bookmarks', '/bookmarks/{bookmarkId}/assets/{assetId}', 'DELETE'] as const
}

export function getDeleteBookmarksBookmarkIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bookmarks>['assets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookmarksBookmarkIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bookmarks(toValue(params))
        .assets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookmarksBookmarkIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmarks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bookmarks>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']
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
  const mutationDefaults = getDeleteBookmarksBookmarkIdAssetsAssetIdMutationOptions<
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

export function getListsQueryKey() {
  return ['lists', '/lists'] as const
}

export function getListsQueryOptions(options?: Parameters<typeof client.lists.get>[0]) {
  return {
    queryKey: getListsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          ReturnType<typeof getListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lists.get({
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

export function getPostListsMutationKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function getPostListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lists.post>[0]
      options?: Parameters<typeof client.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lists.post>[0]
            options?: Parameters<typeof client.lists.post>[1]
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
  const mutationDefaults = getPostListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
) {
  return ['lists', '/lists/{listId}', toValue(params)] as const
}

export function getListsListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteListsListIdMutationKey() {
  return ['lists', '/lists/{listId}', 'DELETE'] as const
}

export function getDeleteListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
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
  const mutationDefaults = getDeleteListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchListsListIdMutationKey() {
  return ['lists', '/lists/{listId}', 'PATCH'] as const
}

export function getPatchListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['patch']>[1]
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
  const mutationDefaults = getPatchListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsListIdBookmarksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{listId}/bookmarks', toValue(params), keyArgs] as const
}

export function getListsListIdBookmarksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['bookmarks']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdBookmarksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .bookmarks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdBookmarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['bookmarks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdBookmarksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .bookmarks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListsListIdBookmarksBookmarkIdMutationKey() {
  return ['lists', '/lists/{listId}/bookmarks/{bookmarkId}', 'PUT'] as const
}

export function getPutListsListIdBookmarksBookmarkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['bookmarks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListIdBookmarksBookmarkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        .bookmarks(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsListIdBookmarksBookmarkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['bookmarks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>[1]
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
  const mutationDefaults = getPutListsListIdBookmarksBookmarkIdMutationOptions<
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

export function getDeleteListsListIdBookmarksBookmarkIdMutationKey() {
  return ['lists', '/lists/{listId}/bookmarks/{bookmarkId}', 'DELETE'] as const
}

export function getDeleteListsListIdBookmarksBookmarkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['bookmarks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListsListIdBookmarksBookmarkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        .bookmarks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsListIdBookmarksBookmarkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['bookmarks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']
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
  const mutationDefaults = getDeleteListsListIdBookmarksBookmarkIdMutationOptions<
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

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return ['tags', '/tags/{tagId}', toValue(params)] as const
}

export function getTagsTagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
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
  const mutationDefaults = getDeleteTagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'PATCH'] as const
}

export function getPatchTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['patch']>[1]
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
  const mutationDefaults = getPatchTagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagIdBookmarksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/bookmarks', toValue(params), keyArgs] as const
}

export function getTagsTagIdBookmarksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['bookmarks']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdBookmarksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .bookmarks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTagIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdBookmarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['bookmarks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdBookmarksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .bookmarks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHighlightsQueryKey(options?: Parameters<typeof client.highlights.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['highlights', '/highlights', keyArgs] as const
}

export function getHighlightsQueryOptions(options?: Parameters<typeof client.highlights.get>[0]) {
  return {
    queryKey: getHighlightsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.highlights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHighlights<
  TData = Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.highlights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
          ReturnType<typeof getHighlightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.highlights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHighlightsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.highlights.get({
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

export function getPostHighlightsMutationKey() {
  return ['highlights', '/highlights', 'POST'] as const
}

export function getPostHighlightsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.highlights.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.highlights.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.highlights.post>[0]
      options?: Parameters<typeof client.highlights.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHighlightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.highlights.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHighlights<
  TError = Exclude<Awaited<ReturnType<typeof client.highlights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.highlights.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.highlights.post>[0]
            options?: Parameters<typeof client.highlights.post>[1]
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
  const mutationDefaults = getPostHighlightsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHighlightsHighlightIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>,
) {
  return ['highlights', '/highlights/{highlightId}', toValue(params)] as const
}

export function getHighlightsHighlightIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>,
  options?: Parameters<ReturnType<typeof client.highlights>['get']>[0],
) {
  return {
    queryKey: computed(() => getHighlightsHighlightIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .highlights(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHighlightsHighlightId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHighlightsHighlightIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.highlights>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHighlightsHighlightIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .highlights(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteHighlightsHighlightIdMutationKey() {
  return ['highlights', '/highlights/{highlightId}', 'DELETE'] as const
}

export function getDeleteHighlightsHighlightIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.highlights>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.highlights>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.highlights>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHighlightsHighlightIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.highlights(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHighlightsHighlightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.highlights>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.highlights>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.highlights>['delete']>[1]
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
  const mutationDefaults = getDeleteHighlightsHighlightIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchHighlightsHighlightIdMutationKey() {
  return ['highlights', '/highlights/{highlightId}', 'PATCH'] as const
}

export function getPatchHighlightsHighlightIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.highlights>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.highlights>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.highlights>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchHighlightsHighlightIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.highlights(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchHighlightsHighlightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.highlights>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.highlights>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.highlights>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.highlights>['patch']>[1]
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
  const mutationDefaults = getPatchHighlightsHighlightIdMutationOptions<TError, TOnMutateResult>(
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function getUsersMeStatsQueryKey() {
  return ['users', '/users/me/stats'] as const
}

export function getUsersMeStatsQueryOptions(
  options?: Parameters<typeof client.users.me.stats.get>[0],
) {
  return {
    queryKey: getUsersMeStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeStats<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.stats.get({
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

export function getPostAssetsMutationKey() {
  return ['assets', '/assets', 'POST'] as const
}

export function getPostAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.post>[0]
      options?: Parameters<typeof client.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.post>[0]
            options?: Parameters<typeof client.assets.post>[1]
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
  const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
) {
  return ['assets', '/assets/{assetId}', toValue(params)] as const
}

export function getAssetsAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsAssetIdSignedUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
) {
  return ['assets', '/assets/{assetId}/signed-url', toValue(params)] as const
}

export function getAssetsAssetIdSignedUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['signed-url']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetIdSignedUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        ['signed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsAssetIdSignedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetIdSignedUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['signed-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetIdSignedUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          ['signed-url'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAdminUsersUserIdMutationKey() {
  return ['admin', '/admin/users/{userId}', 'PUT'] as const
}

export function getPutAdminUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['put']>[1]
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
  const mutationDefaults = getPutAdminUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminJobsTriggerRecrawlMutationKey() {
  return ['admin', '/admin/jobs/trigger/recrawl', 'POST'] as const
}

export function getPostAdminJobsTriggerRecrawlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.recrawl.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.jobs.trigger.recrawl.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.jobs.trigger.recrawl.post>[0]
      options?: Parameters<typeof client.admin.jobs.trigger.recrawl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminJobsTriggerRecrawlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.jobs.trigger.recrawl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminJobsTriggerRecrawl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.recrawl.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.jobs.trigger.recrawl.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.jobs.trigger.recrawl.post>[0]
            options?: Parameters<typeof client.admin.jobs.trigger.recrawl.post>[1]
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
  const mutationDefaults = getPostAdminJobsTriggerRecrawlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminJobsTriggerReindexMutationKey() {
  return ['admin', '/admin/jobs/trigger/reindex', 'POST'] as const
}

export function getPostAdminJobsTriggerReindexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.reindex.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.jobs.trigger.reindex.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.jobs.trigger.reindex.post>[0]
      options?: Parameters<typeof client.admin.jobs.trigger.reindex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminJobsTriggerReindexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.jobs.trigger.reindex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminJobsTriggerReindex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.reindex.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.jobs.trigger.reindex.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.jobs.trigger.reindex.post>[0]
            options?: Parameters<typeof client.admin.jobs.trigger.reindex.post>[1]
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
  const mutationDefaults = getPostAdminJobsTriggerReindexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminJobsTriggerInferenceMutationKey() {
  return ['admin', '/admin/jobs/trigger/inference', 'POST'] as const
}

export function getPostAdminJobsTriggerInferenceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.inference.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.jobs.trigger.inference.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.jobs.trigger.inference.post>[0]
      options?: Parameters<typeof client.admin.jobs.trigger.inference.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminJobsTriggerInferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.jobs.trigger.inference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminJobsTriggerInference<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.inference.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.jobs.trigger.inference.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.jobs.trigger.inference.post>[0]
            options?: Parameters<typeof client.admin.jobs.trigger.inference.post>[1]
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
  const mutationDefaults = getPostAdminJobsTriggerInferenceMutationOptions<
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

export function getBackupsQueryKey() {
  return ['backups', '/backups'] as const
}

export function getBackupsQueryOptions(options?: Parameters<typeof client.backups.get>[0]) {
  return {
    queryKey: getBackupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBackups<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
          ReturnType<typeof getBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBackupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backups.get({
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

export function getPostBackupsMutationKey() {
  return ['backups', '/backups', 'POST'] as const
}

export function getPostBackupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backups.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.backups.post>[0]
      options?: Parameters<typeof client.backups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackups<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backups.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.backups.post>[0]
            options?: Parameters<typeof client.backups.post>[1]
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
  const mutationDefaults = getPostBackupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupsBackupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
) {
  return ['backups', '/backups/{backupId}', toValue(params)] as const
}

export function getBackupsBackupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: Parameters<ReturnType<typeof client.backups>['get']>[0],
) {
  return {
    queryKey: computed(() => getBackupsBackupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .backups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBackupsBackupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBackupsBackupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBackupsBackupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .backups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBackupsBackupIdMutationKey() {
  return ['backups', '/backups/{backupId}', 'DELETE'] as const
}

export function getDeleteBackupsBackupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.backups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.backups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupsBackupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupsBackupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.backups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.backups>['delete']>[1]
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
  const mutationDefaults = getDeleteBackupsBackupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupsBackupIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
) {
  return ['backups', '/backups/{backupId}/download', toValue(params)] as const
}

export function getBackupsBackupIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: Parameters<ReturnType<typeof client.backups>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getBackupsBackupIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .backups(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBackupsBackupIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBackupsBackupIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBackupsBackupIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .backups(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeedsQueryKey() {
  return ['feeds', '/feeds'] as const
}

export function getFeedsQueryOptions(options?: Parameters<typeof client.feeds.get>[0]) {
  return {
    queryKey: getFeedsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
          ReturnType<typeof getFeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feeds.get({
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

export function getPostFeedsMutationKey() {
  return ['feeds', '/feeds', 'POST'] as const
}

export function getPostFeedsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feeds.post>[0]
      options?: Parameters<typeof client.feeds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.feeds.post>[0]
            options?: Parameters<typeof client.feeds.post>[1]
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
  const mutationDefaults = getPostFeedsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeedsFeedIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
) {
  return ['feeds', '/feeds/{feedId}', toValue(params)] as const
}

export function getFeedsFeedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.feeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeedsFeedIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .feeds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeedsFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedsFeedIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeedsFeedIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .feeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFeedsFeedIdMutationKey() {
  return ['feeds', '/feeds/{feedId}', 'DELETE'] as const
}

export function getDeleteFeedsFeedIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeedsFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeedsFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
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
  const mutationDefaults = getDeleteFeedsFeedIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFeedsFeedIdMutationKey() {
  return ['feeds', '/feeds/{feedId}', 'PATCH'] as const
}

export function getPatchFeedsFeedIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.feeds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.feeds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFeedsFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFeedsFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.feeds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['patch']>[1]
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
  const mutationDefaults = getPatchFeedsFeedIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeedsFeedIdFetchMutationKey() {
  return ['feeds', '/feeds/{feedId}/fetch', 'POST'] as const
}

export function getPostFeedsFeedIdFetchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds>['fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds>['fetch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.feeds>['fetch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsFeedIdFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds(toValue(params)).fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsFeedIdFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['fetch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.feeds>['fetch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['fetch']['post']>[1]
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
  const mutationDefaults = getPostFeedsFeedIdFetchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
