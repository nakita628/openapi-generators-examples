import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getBookmarksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(options?: Parameters<typeof client.bookmarks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksQueryKey>
  >({
    queryKey: getBookmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarks<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookmarks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBookmarksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBookmarks<
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bookmarks.post>[0]
            options?: Parameters<typeof client.bookmarks.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookmarksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBookmarksSearchQueryKey(
  options: Parameters<typeof client.bookmarks.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/search', keyArgs] as const
}

export function getBookmarksSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.search.get>>['error'], null>,
>(options: Parameters<typeof client.bookmarks.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksSearchQueryKey>
  >({
    queryKey: getBookmarksSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bookmarks.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarksSearch<
  TData = Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookmarks.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bookmarks.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bookmarks.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBookmarksSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBookmarksCheckUrlQueryKey(
  options: Parameters<(typeof client.bookmarks)['check-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/check-url', keyArgs] as const
}

export function getBookmarksCheckUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.bookmarks)['check-url']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksCheckUrlQueryKey>
  >({
    queryKey: getBookmarksCheckUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bookmarks['check-url'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarksCheckUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bookmarks)['check-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksCheckUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.bookmarks)['check-url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBookmarksCheckUrlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBookmarksBookmarkIdQueryKey(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/{bookmarkId}', params, keyArgs] as const
}

export function getBookmarksBookmarkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksBookmarkIdQueryKey>
  >({
    queryKey: getBookmarksBookmarkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookmarks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarksBookmarkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksBookmarkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBookmarksBookmarkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookmarks>[0]) {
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
      const { data, error } = await client.bookmarks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBookmarksBookmarkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBookmarksBookmarkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookmarks>[0]) {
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
      const { data, error } = await client.bookmarks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBookmarksBookmarkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBookmarksBookmarkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBookmarksBookmarkIdContentQueryKey(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookmarks', '/bookmarks/{bookmarkId}/content', params, keyArgs] as const
}

export function getBookmarksBookmarkIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksBookmarkIdContentQueryKey>
  >({
    queryKey: getBookmarksBookmarkIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookmarks(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarksBookmarkIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksBookmarkIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBookmarksBookmarkIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookmarks>[0]) {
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
      const { data, error } = await client.bookmarks(params).summarize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBookmarksBookmarkIdSummarize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['summarize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookmarksBookmarkIdSummarizeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookmarks>[0]) {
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
      const { data, error } = await client.bookmarks(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBookmarksBookmarkIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookmarksBookmarkIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookmarks>[0]) {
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
      const { data, error } = await client.bookmarks(params).tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBookmarksBookmarkIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBookmarksBookmarkIdTagsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBookmarksBookmarkIdListsQueryKey(
  params: Parameters<typeof client.bookmarks>[0],
) {
  return ['bookmarks', '/bookmarks/{bookmarkId}/lists', params] as const
}

export function getBookmarksBookmarkIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksBookmarkIdListsQueryKey>
  >({
    queryKey: getBookmarksBookmarkIdListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookmarks(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarksBookmarkIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksBookmarkIdListsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['lists']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBookmarksBookmarkIdListsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBookmarksBookmarkIdHighlightsQueryKey(
  params: Parameters<typeof client.bookmarks>[0],
) {
  return ['bookmarks', '/bookmarks/{bookmarkId}/highlights', params] as const
}

export function getBookmarksBookmarkIdHighlightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.bookmarks>['highlights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookmarksBookmarkIdHighlightsQueryKey>
  >({
    queryKey: getBookmarksBookmarkIdHighlightsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookmarks(params)
        .highlights.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBookmarksBookmarkIdHighlights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmarks>['highlights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookmarksBookmarkIdHighlightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookmarks>['highlights']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBookmarksBookmarkIdHighlightsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookmarks>[0]) {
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
      const { data, error } = await client.bookmarks(params).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBookmarksBookmarkIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookmarks>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookmarksBookmarkIdAssetsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.bookmarks>[0],
  params2: Parameters<ReturnType<typeof client.bookmarks>['assets']>[0],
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
      const { data, error } = await client.bookmarks(params).assets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBookmarksBookmarkIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  params2: () => Parameters<ReturnType<typeof client.bookmarks>['assets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBookmarksBookmarkIdAssetsAssetIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.bookmarks>[0],
  params2: Parameters<ReturnType<typeof client.bookmarks>['assets']>[0],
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
      const { data, error } = await client.bookmarks(params).assets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBookmarksBookmarkIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bookmarks>['assets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmarks>[0],
  params2: () => Parameters<ReturnType<typeof client.bookmarks>['assets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBookmarksBookmarkIdAssetsAssetIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListsQueryKey() {
  return ['lists', '/lists'] as const
}

export function getListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsQueryKey>
  >({
    queryKey: getListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lists.post>[0]
            options?: Parameters<typeof client.lists.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListsListIdQueryKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{listId}', params] as const
}

export function getListsListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsListIdQueryKey>
  >({
    queryKey: getListsListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListsListIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsListIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteListsListIdMutationKey() {
  return ['lists', '/lists/{listId}', 'DELETE'] as const
}

export function getDeleteListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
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
      const { data, error } = await client.lists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteListsListIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchListsListIdMutationKey() {
  return ['lists', '/lists/{listId}', 'PATCH'] as const
}

export function getPatchListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lists>[0]) {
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
      const { data, error } = await client.lists(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchListsListIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getListsListIdBookmarksQueryKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{listId}/bookmarks', params, keyArgs] as const
}

export function getListsListIdBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['bookmarks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsListIdBookmarksQueryKey>
  >({
    queryKey: getListsListIdBookmarksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .bookmarks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListsListIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['bookmarks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListsListIdBookmarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['bookmarks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListsListIdBookmarksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['bookmarks']>[0],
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
      const { data, error } = await client.lists(params).bookmarks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutListsListIdBookmarksBookmarkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  params2: () => Parameters<ReturnType<typeof client.lists>['bookmarks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutListsListIdBookmarksBookmarkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['bookmarks']>[0],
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
      const { data, error } = await client.lists(params).bookmarks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteListsListIdBookmarksBookmarkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.lists>['bookmarks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.lists>[0],
  params2: () => Parameters<ReturnType<typeof client.lists>['bookmarks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteListsListIdBookmarksBookmarkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsTagIdQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{tagId}', params] as const
}

export function getTagsTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdQueryKey>
  >({
    queryKey: getTagsTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsTagIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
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
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTagsTagIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'PATCH'] as const
}

export function getPatchTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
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
      const { data, error } = await client.tags(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTagsTagIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsTagIdBookmarksQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/bookmarks', params, keyArgs] as const
}

export function getTagsTagIdBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['bookmarks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdBookmarksQueryKey>
  >({
    queryKey: getTagsTagIdBookmarksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .bookmarks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsTagIdBookmarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['bookmarks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagIdBookmarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['bookmarks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTagsTagIdBookmarksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHighlightsQueryKey(options?: Parameters<typeof client.highlights.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['highlights', '/highlights', keyArgs] as const
}

export function getHighlightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.highlights.get>>['error'], null>,
>(options?: Parameters<typeof client.highlights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHighlightsQueryKey>
  >({
    queryKey: getHighlightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.highlights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHighlights<
  TData = Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.highlights.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.highlights.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHighlightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.highlights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHighlightsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostHighlights<
  TError = Exclude<Awaited<ReturnType<typeof client.highlights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.highlights.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.highlights.post>[0]
            options?: Parameters<typeof client.highlights.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHighlightsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHighlightsHighlightIdQueryKey(params: Parameters<typeof client.highlights>[0]) {
  return ['highlights', '/highlights/{highlightId}', params] as const
}

export function getHighlightsHighlightIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.highlights>[0],
  options?: Parameters<ReturnType<typeof client.highlights>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHighlightsHighlightIdQueryKey>
  >({
    queryKey: getHighlightsHighlightIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .highlights(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHighlightsHighlightId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.highlights>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.highlights>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHighlightsHighlightIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.highlights>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHighlightsHighlightIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.highlights>[0]) {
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
      const { data, error } = await client.highlights(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteHighlightsHighlightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.highlights>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteHighlightsHighlightIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.highlights>[0]) {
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
      const { data, error } = await client.highlights(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchHighlightsHighlightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.highlights>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.highlights>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchHighlightsHighlightIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersMeStatsQueryKey() {
  return ['users', '/users/me/stats'] as const
}

export function getUsersMeStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeStatsQueryKey>
  >({
    queryKey: getUsersMeStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMeStats<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.stats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.post>[0]
            options?: Parameters<typeof client.assets.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetsAssetIdQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{assetId}', params] as const
}

export function getAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdQueryKey>
  >({
    queryKey: getAssetsAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsAssetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetsAssetIdSignedUrlQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{assetId}/signed-url', params] as const
}

export function getAssetsAssetIdSignedUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['signed-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdSignedUrlQueryKey>
  >({
    queryKey: getAssetsAssetIdSignedUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        ['signed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsAssetIdSignedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['signed-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetIdSignedUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['signed-url']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsAssetIdSignedUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.admin.users>[0]) {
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
      const { data, error } = await client.admin.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminUsersUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAdminJobsTriggerRecrawl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.recrawl.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminJobsTriggerRecrawlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAdminJobsTriggerReindex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.reindex.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminJobsTriggerReindexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAdminJobsTriggerInference<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.jobs.trigger.inference.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminJobsTriggerInferenceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBackupsQueryKey() {
  return ['backups', '/backups'] as const
}

export function getBackupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(options?: Parameters<typeof client.backups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupsQueryKey>
  >({
    queryKey: getBackupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBackups<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBackupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBackups<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backups.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.backups.post>[0]
            options?: Parameters<typeof client.backups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBackupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBackupsBackupIdQueryKey(params: Parameters<typeof client.backups>[0]) {
  return ['backups', '/backups/{backupId}', params] as const
}

export function getBackupsBackupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.backups>[0],
  options?: Parameters<ReturnType<typeof client.backups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupsBackupIdQueryKey>
  >({
    queryKey: getBackupsBackupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .backups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBackupsBackupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.backups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupsBackupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupsBackupIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteBackupsBackupIdMutationKey() {
  return ['backups', '/backups/{backupId}', 'DELETE'] as const
}

export function getDeleteBackupsBackupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.backups>[0]) {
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
      const { data, error } = await client.backups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBackupsBackupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.backups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBackupsBackupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBackupsBackupIdDownloadQueryKey(params: Parameters<typeof client.backups>[0]) {
  return ['backups', '/backups/{backupId}/download', params] as const
}

export function getBackupsBackupIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backups>[0],
  options?: Parameters<ReturnType<typeof client.backups>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupsBackupIdDownloadQueryKey>
  >({
    queryKey: getBackupsBackupIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .backups(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBackupsBackupIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.backups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupsBackupIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupsBackupIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFeedsQueryKey() {
  return ['feeds', '/feeds'] as const
}

export function getFeedsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: Parameters<typeof client.feeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsQueryKey>
  >({
    queryKey: getFeedsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFeedsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeedsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.feeds.post>[0]
            options?: Parameters<typeof client.feeds.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFeedsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFeedsFeedIdQueryKey(params: Parameters<typeof client.feeds>[0]) {
  return ['feeds', '/feeds/{feedId}', params] as const
}

export function getFeedsFeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: Parameters<ReturnType<typeof client.feeds>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsFeedIdQueryKey>
  >({
    queryKey: getFeedsFeedIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .feeds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFeedsFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.feeds>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeedsFeedIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeedsFeedIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFeedsFeedIdMutationKey() {
  return ['feeds', '/feeds/{feedId}', 'DELETE'] as const
}

export function getDeleteFeedsFeedIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds>[0]) {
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
      const { data, error } = await client.feeds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFeedsFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.feeds>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFeedsFeedIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchFeedsFeedIdMutationKey() {
  return ['feeds', '/feeds/{feedId}', 'PATCH'] as const
}

export function getPatchFeedsFeedIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds>[0]) {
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
      const { data, error } = await client.feeds(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFeedsFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.feeds>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFeedsFeedIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.feeds>[0]) {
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
      const { data, error } = await client.feeds(params).fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFeedsFeedIdFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.feeds>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFeedsFeedIdFetchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
