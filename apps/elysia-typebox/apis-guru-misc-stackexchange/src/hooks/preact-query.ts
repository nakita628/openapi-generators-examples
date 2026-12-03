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

export function getAccessTokensKey() {
  return ['access-tokens'] as const
}

export function getAnswersKey() {
  return ['answers'] as const
}

export function getAppsKey() {
  return ['apps'] as const
}

export function getBadgesKey() {
  return ['badges'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getErrorsKey() {
  return ['errors'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFiltersKey() {
  return ['filters'] as const
}

export function getInboxKey() {
  return ['inbox'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getPostsKey() {
  return ['posts'] as const
}

export function getPrivilegesKey() {
  return ['privileges'] as const
}

export function getQuestionsKey() {
  return ['questions'] as const
}

export function getRevisionsKey() {
  return ['revisions'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSimilarKey() {
  return ['similar'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getSuggestedEditsKey() {
  return ['suggested-edits'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAccessTokensAccessTokensQueryKey(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access-tokens', '/access-tokens/{accessTokens}', params, keyArgs] as const
}

export function getAccessTokensAccessTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessTokensAccessTokensQueryKey>
  >({
    queryKey: getAccessTokensAccessTokensQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['access-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessTokensAccessTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessTokensAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccessTokensAccessTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccessTokensAccessTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessTokensAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccessTokensAccessTokensQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccessTokensAccessTokensInvalidateQueryKey(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access-tokens', '/access-tokens/{accessTokens}/invalidate', params, keyArgs] as const
}

export function getAccessTokensAccessTokensInvalidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessTokensAccessTokensInvalidateQueryKey>
  >({
    queryKey: getAccessTokensAccessTokensInvalidateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['access-tokens'](params).invalidate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessTokensAccessTokensInvalidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessTokensAccessTokensInvalidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccessTokensAccessTokensInvalidateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccessTokensAccessTokensInvalidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-tokens']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessTokensAccessTokensInvalidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccessTokensAccessTokensInvalidateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnswersQueryKey(options: Parameters<typeof client.answers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['answers', '/answers', keyArgs] as const
}

export function getAnswersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.answers.get>>['error'], null>,
>(options: Parameters<typeof client.answers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnswersQueryKey>
  >({
    queryKey: getAnswersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.answers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.answers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.answers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.answers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.answers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnswersIdsQueryKey(
  params: Parameters<typeof client.answers>[0],
  options: Parameters<ReturnType<typeof client.answers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['answers', '/answers/{ids}', params, keyArgs] as const
}

export function getAnswersIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.answers>[0],
  options: Parameters<ReturnType<typeof client.answers>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnswersIdsQueryKey>
  >({
    queryKey: getAnswersIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .answers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnswersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.answers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnswersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAnswersIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnswersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.answers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnswersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAnswersIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnswersIdsCommentsQueryKey(
  params: Parameters<typeof client.answers>[0],
  options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['answers', '/answers/{ids}/comments', params, keyArgs] as const
}

export function getAnswersIdsCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.answers>[0],
  options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnswersIdsCommentsQueryKey>
  >({
    queryKey: getAnswersIdsCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .answers(params)
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnswersIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.answers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnswersIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAnswersIdsCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnswersIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.answers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnswersIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAnswersIdsCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsAccessTokensDeAuthenticateQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{accessTokens}/de-authenticate', params, keyArgs] as const
}

export function getAppsAccessTokensDeAuthenticateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAccessTokensDeAuthenticateQueryKey>
  >({
    queryKey: getAppsAccessTokensDeAuthenticateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        ['de-authenticate'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppsAccessTokensDeAuthenticate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAccessTokensDeAuthenticateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppsAccessTokensDeAuthenticateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsAccessTokensDeAuthenticate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAccessTokensDeAuthenticateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppsAccessTokensDeAuthenticateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBadgesQueryKey(options: Parameters<typeof client.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges', keyArgs] as const
}

export function getBadgesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.get>>['error'], null>,
>(options: Parameters<typeof client.badges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadgesQueryKey>
  >({
    queryKey: getBadgesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.badges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBadges<
  TData = Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBadgesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBadges<
  TData = Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBadgesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBadgesNameQueryKey(options: Parameters<typeof client.badges.name.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/name', keyArgs] as const
}

export function getBadgesNameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.name.get>>['error'], null>,
>(options: Parameters<typeof client.badges.name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadgesNameQueryKey>
  >({
    queryKey: getBadgesNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.badges.name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBadgesName<
  TData = Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBadgesNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBadgesName<
  TData = Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBadgesNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBadgesRecipientsQueryKey(
  options: Parameters<typeof client.badges.recipients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/recipients', keyArgs] as const
}

export function getBadgesRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.badges.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.recipients.get>>['error'], null>,
>(options: Parameters<typeof client.badges.recipients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.badges.recipients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadgesRecipientsQueryKey>
  >({
    queryKey: getBadgesRecipientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.badges.recipients.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBadgesRecipients<
  TData = Extract<
    Awaited<ReturnType<typeof client.badges.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.recipients.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.recipients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.recipients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBadgesRecipientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBadgesRecipients<
  TData = Extract<
    Awaited<ReturnType<typeof client.badges.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.recipients.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.recipients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.recipients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBadgesRecipientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBadgesTagsQueryKey(options: Parameters<typeof client.badges.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/tags', keyArgs] as const
}

export function getBadgesTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.tags.get>>['error'], null>,
>(options: Parameters<typeof client.badges.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadgesTagsQueryKey>
  >({
    queryKey: getBadgesTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.badges.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBadgesTags<
  TData = Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBadgesTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBadgesTags<
  TData = Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBadgesTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBadgesIdsQueryKey(
  params: Parameters<typeof client.badges>[0],
  options: Parameters<ReturnType<typeof client.badges>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/{ids}', params, keyArgs] as const
}

export function getBadgesIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.badges>[0],
  options: Parameters<ReturnType<typeof client.badges>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBadgesIdsQueryKey>
  >({
    queryKey: getBadgesIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .badges(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBadgesIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.badges>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBadgesIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBadgesIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.badges>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBadgesIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBadgesIdsRecipientsQueryKey(
  params: Parameters<typeof client.badges>[0],
  options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/{ids}/recipients', params, keyArgs] as const
}

export function getBadgesIdsRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.badges>[0],
  options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBadgesIdsRecipientsQueryKey>
  >({
    queryKey: getBadgesIdsRecipientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .badges(params)
        .recipients.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBadgesIdsRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.badges>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesIdsRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBadgesIdsRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBadgesIdsRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.badges>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBadgesIdsRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBadgesIdsRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommentsQueryKey(options: Parameters<typeof client.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments', keyArgs] as const
}

export function getCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(options: Parameters<typeof client.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsQueryKey>
  >({
    queryKey: getCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommentsIdsQueryKey(
  params: Parameters<typeof client.comments>[0],
  options: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/{ids}', params, keyArgs] as const
}

export function getCommentsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdsQueryKey>
  >({
    queryKey: getCommentsIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCommentsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCommentsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommentsIdDeleteMutationKey() {
  return ['comments', '/comments/{id}/delete', 'POST'] as const
}

export function getPostCommentsIdDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['delete']['post']>[0]
      options: Parameters<ReturnType<typeof client.comments>['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsIdDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommentsIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.comments>['delete']['post']>[0]
          options: Parameters<ReturnType<typeof client.comments>['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsIdDeleteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommentsIdEditMutationKey() {
  return ['comments', '/comments/{id}/edit', 'POST'] as const
}

export function getPostCommentsIdEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['edit']['post']>[0]
      options: Parameters<ReturnType<typeof client.comments>['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommentsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['edit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.comments>['edit']['post']>[0]
          options: Parameters<ReturnType<typeof client.comments>['edit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsIdEditMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getErrorsQueryKey(options?: Parameters<typeof client.errors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['errors', '/errors', keyArgs] as const
}

export function getErrorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.errors.get>>['error'], null>,
>(options?: Parameters<typeof client.errors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getErrorsQueryKey>
  >({
    queryKey: getErrorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.errors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useErrors<
  TData = Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.errors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.errors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseErrors<
  TData = Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.errors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.errors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getErrorsIdQueryKey(params: Parameters<typeof client.errors>[0]) {
  return ['errors', '/errors/{id}', params] as const
}

export function getErrorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.errors>[0],
  options?: Parameters<ReturnType<typeof client.errors>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getErrorsIdQueryKey>
  >({
    queryKey: getErrorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .errors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useErrorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.errors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getErrorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.errors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getErrorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseErrorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.errors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getErrorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.errors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getErrorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsQueryKey(options: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFiltersCreateQueryKey(
  options?: Parameters<typeof client.filters.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['filters', '/filters/create', keyArgs] as const
}

export function getFiltersCreateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.create.get>>['error'], null>,
>(options?: Parameters<typeof client.filters.create.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFiltersCreateQueryKey>
  >({
    queryKey: getFiltersCreateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.filters.create.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiltersCreate<
  TData = Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.create.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFiltersCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.filters.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFiltersCreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiltersCreate<
  TData = Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.create.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFiltersCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.filters.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFiltersCreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFiltersFiltersQueryKey(params: Parameters<typeof client.filters>[0]) {
  return ['filters', '/filters/{filters}', params] as const
}

export function getFiltersFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.filters>[0],
  options?: Parameters<ReturnType<typeof client.filters>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFiltersFiltersQueryKey>
  >({
    queryKey: getFiltersFiltersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .filters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiltersFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.filters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiltersFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFiltersFiltersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiltersFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.filters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiltersFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFiltersFiltersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboxQueryKey(options?: Parameters<typeof client.inbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox', '/inbox', keyArgs] as const
}

export function getInboxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.get>>['error'], null>,
>(options?: Parameters<typeof client.inbox.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxQueryKey>
  >({
    queryKey: getInboxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbox.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInbox<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInbox<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboxUnreadQueryKey(options?: Parameters<typeof client.inbox.unread.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox', '/inbox/unread', keyArgs] as const
}

export function getInboxUnreadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.unread.get>>['error'], null>,
>(options?: Parameters<typeof client.inbox.unread.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxUnreadQueryKey>
  >({
    queryKey: getInboxUnreadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbox.unread.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.unread.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.unread.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoQueryKey(options: Parameters<typeof client.info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info', keyArgs] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQueryKey(options: Parameters<typeof client.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me', keyArgs] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeAnswersQueryKey(options: Parameters<typeof client.me.answers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/answers', keyArgs] as const
}

export function getMeAnswersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.answers.get>>['error'], null>,
>(options: Parameters<typeof client.me.answers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeAnswersQueryKey>
  >({
    queryKey: getMeAnswersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.answers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.answers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.answers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.answers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.answers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeAssociatedQueryKey(options?: Parameters<typeof client.me.associated.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/associated', keyArgs] as const
}

export function getMeAssociatedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.associated.get>>['error'], null>,
>(options?: Parameters<typeof client.me.associated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeAssociatedQueryKey>
  >({
    queryKey: getMeAssociatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.associated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeAssociated<
  TData = Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.associated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeAssociatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.associated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeAssociatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeAssociated<
  TData = Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.associated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeAssociatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.associated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeAssociatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeBadgesQueryKey(options: Parameters<typeof client.me.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/badges', keyArgs] as const
}

export function getMeBadgesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.badges.get>>['error'], null>,
>(options: Parameters<typeof client.me.badges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeBadgesQueryKey>
  >({
    queryKey: getMeBadgesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.badges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeBadges<
  TData = Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeBadgesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeBadges<
  TData = Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeBadgesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeCommentsQueryKey(options: Parameters<typeof client.me.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/comments', keyArgs] as const
}

export function getMeCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.comments.get>>['error'], null>,
>(options: Parameters<typeof client.me.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeCommentsQueryKey>
  >({
    queryKey: getMeCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeComments<
  TData = Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeComments<
  TData = Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeCommentsToIdQueryKey(
  params: Parameters<typeof client.me.comments>[0],
  options: Parameters<ReturnType<typeof client.me.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/comments/{toId}', params, keyArgs] as const
}

export function getMeCommentsToIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.comments>[0],
  options: Parameters<ReturnType<typeof client.me.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeCommentsToIdQueryKey>
  >({
    queryKey: getMeCommentsToIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .comments(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeCommentsToId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.comments>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeCommentsToIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeCommentsToIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeCommentsToId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.comments>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeCommentsToIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeCommentsToIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeFavoritesQueryKey(options: Parameters<typeof client.me.favorites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/favorites', keyArgs] as const
}

export function getMeFavoritesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.get>>['error'], null>,
>(options: Parameters<typeof client.me.favorites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFavoritesQueryKey>
  >({
    queryKey: getMeFavoritesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.favorites.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeFavorites<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.favorites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeFavoritesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeFavorites<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.favorites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeFavoritesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeInboxQueryKey(options: Parameters<typeof client.me.inbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/inbox', keyArgs] as const
}

export function getMeInboxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.get>>['error'], null>,
>(options: Parameters<typeof client.me.inbox.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeInboxQueryKey>
  >({
    queryKey: getMeInboxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.inbox.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeInbox<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeInboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeInbox<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeInboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeInboxUnreadQueryKey(
  options: Parameters<typeof client.me.inbox.unread.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/inbox/unread', keyArgs] as const
}

export function getMeInboxUnreadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.unread.get>>['error'], null>,
>(options: Parameters<typeof client.me.inbox.unread.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeInboxUnreadQueryKey>
  >({
    queryKey: getMeInboxUnreadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.inbox.unread.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.unread.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeInboxUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeInboxUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.unread.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeInboxUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeInboxUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeMentionedQueryKey(options: Parameters<typeof client.me.mentioned.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/mentioned', keyArgs] as const
}

export function getMeMentionedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.mentioned.get>>['error'], null>,
>(options: Parameters<typeof client.me.mentioned.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeMentionedQueryKey>
  >({
    queryKey: getMeMentionedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.mentioned.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeMentioned<
  TData = Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.mentioned.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeMentionedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.mentioned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeMentionedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeMentioned<
  TData = Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.mentioned.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeMentionedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.mentioned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeMentionedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeMergesQueryKey(options?: Parameters<typeof client.me.merges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/merges', keyArgs] as const
}

export function getMeMergesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.merges.get>>['error'], null>,
>(options?: Parameters<typeof client.me.merges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeMergesQueryKey>
  >({
    queryKey: getMeMergesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.merges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeMerges<
  TData = Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.merges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeMergesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.merges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeMergesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeMerges<
  TData = Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.merges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeMergesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.merges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeMergesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeNotificationsQueryKey(
  options: Parameters<typeof client.me.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/notifications', keyArgs] as const
}

export function getMeNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.get>>['error'], null>,
>(options: Parameters<typeof client.me.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeNotificationsQueryKey>
  >({
    queryKey: getMeNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.notifications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeNotificationsUnreadQueryKey(
  options: Parameters<typeof client.me.notifications.unread.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/notifications/unread', keyArgs] as const
}

export function getMeNotificationsUnreadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.unread.get>>['error'], null>,
>(options: Parameters<typeof client.me.notifications.unread.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeNotificationsUnreadQueryKey>
  >({
    queryKey: getMeNotificationsUnreadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.notifications.unread.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.unread.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeNotificationsUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeNotificationsUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.unread.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeNotificationsUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeNotificationsUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMePrivilegesQueryKey(options: Parameters<typeof client.me.privileges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/privileges', keyArgs] as const
}

export function getMePrivilegesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.privileges.get>>['error'], null>,
>(options: Parameters<typeof client.me.privileges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePrivilegesQueryKey>
  >({
    queryKey: getMePrivilegesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.privileges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.privileges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMePrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMePrivilegesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.privileges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMePrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMePrivilegesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQuestionsQueryKey(options: Parameters<typeof client.me.questions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions', keyArgs] as const
}

export function getMeQuestionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.get>>['error'], null>,
>(options: Parameters<typeof client.me.questions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQuestionsQueryKey>
  >({
    queryKey: getMeQuestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.questions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQuestionsFeaturedQueryKey(
  options: Parameters<typeof client.me.questions.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/featured', keyArgs] as const
}

export function getMeQuestionsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.featured.get>>['error'], null>,
>(options: Parameters<typeof client.me.questions.featured.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.questions.featured.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQuestionsFeaturedQueryKey>
  >({
    queryKey: getMeQuestionsFeaturedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.questions.featured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.featured.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.questions.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeQuestionsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.featured.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.questions.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeQuestionsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQuestionsNoAnswersQueryKey(
  options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/no-answers', keyArgs] as const
}

export function getMeQuestionsNoAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeQuestionsNoAnswersQueryKey>
  >({
    queryKey: getMeQuestionsNoAnswersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.questions['no-answers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsNoAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeQuestionsNoAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsNoAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeQuestionsNoAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQuestionsUnacceptedQueryKey(
  options: Parameters<typeof client.me.questions.unaccepted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/unaccepted', keyArgs] as const
}

export function getMeQuestionsUnacceptedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>['error'], null>,
>(options: Parameters<typeof client.me.questions.unaccepted.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeQuestionsUnacceptedQueryKey>
  >({
    queryKey: getMeQuestionsUnacceptedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.questions.unaccepted.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeQuestionsUnaccepted<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsUnacceptedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unaccepted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeQuestionsUnacceptedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeQuestionsUnaccepted<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsUnacceptedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unaccepted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeQuestionsUnacceptedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQuestionsUnansweredQueryKey(
  options: Parameters<typeof client.me.questions.unanswered.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/unanswered', keyArgs] as const
}

export function getMeQuestionsUnansweredQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unanswered.get>>['error'], null>,
>(options: Parameters<typeof client.me.questions.unanswered.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeQuestionsUnansweredQueryKey>
  >({
    queryKey: getMeQuestionsUnansweredQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.questions.unanswered.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unanswered.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsUnansweredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unanswered.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeQuestionsUnansweredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unanswered.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeQuestionsUnansweredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unanswered.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeQuestionsUnansweredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeReputationQueryKey(options: Parameters<typeof client.me.reputation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/reputation', keyArgs] as const
}

export function getMeReputationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.reputation.get>>['error'], null>,
>(options: Parameters<typeof client.me.reputation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeReputationQueryKey>
  >({
    queryKey: getMeReputationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.reputation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeReputation<
  TData = Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.reputation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeReputationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.reputation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeReputationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeReputation<
  TData = Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.reputation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeReputationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.reputation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeReputationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeReputationHistoryQueryKey(
  options: Parameters<(typeof client.me)['reputation-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/reputation-history', keyArgs] as const
}

export function getMeReputationHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me)['reputation-history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeReputationHistoryQueryKey>
  >({
    queryKey: getMeReputationHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me['reputation-history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeReputationHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeReputationHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeReputationHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeReputationHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeReputationHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeReputationHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeReputationHistoryFullQueryKey(
  options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/reputation-history/full', keyArgs] as const
}

export function getMeReputationHistoryFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeReputationHistoryFullQueryKey>
  >({
    queryKey: getMeReputationHistoryFullQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me['reputation-history'].full.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeReputationHistoryFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeReputationHistoryFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeReputationHistoryFullQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeReputationHistoryFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeReputationHistoryFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeReputationHistoryFullQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeSuggestedEditsQueryKey(
  options: Parameters<(typeof client.me)['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/suggested-edits', keyArgs] as const
}

export function getMeSuggestedEditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me)['suggested-edits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeSuggestedEditsQueryKey>
  >({
    queryKey: getMeSuggestedEditsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me['suggested-edits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeSuggestedEditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeSuggestedEditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeTagsQueryKey(options: Parameters<typeof client.me.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tags', keyArgs] as const
}

export function getMeTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tags.get>>['error'], null>,
>(options: Parameters<typeof client.me.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeTagsQueryKey>
  >({
    queryKey: getMeTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeTags<
  TData = Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeTags<
  TData = Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeTagsTagsTopAnswersQueryKey(
  params: Parameters<typeof client.me.tags>[0],
  options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tags/{tags}/top-answers', params, keyArgs] as const
}

export function getMeTagsTagsTopAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.tags>[0],
  options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeTagsTagsTopAnswersQueryKey>
  >({
    queryKey: getMeTagsTagsTopAnswersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .tags(params)
        ['top-answers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeTagsTagsTopAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTagsTagsTopAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMeTagsTagsTopAnswersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeTagsTagsTopAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTagsTagsTopAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMeTagsTagsTopAnswersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMeTagsTagsTopQuestionsQueryKey(
  params: Parameters<typeof client.me.tags>[0],
  options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tags/{tags}/top-questions', params, keyArgs] as const
}

export function getMeTagsTagsTopQuestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.tags>[0],
  options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeTagsTagsTopQuestionsQueryKey>
  >({
    queryKey: getMeTagsTagsTopQuestionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .tags(params)
        ['top-questions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeTagsTagsTopQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTagsTagsTopQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMeTagsTagsTopQuestionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeTagsTagsTopQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTagsTagsTopQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMeTagsTagsTopQuestionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMeTimelineQueryKey(options: Parameters<typeof client.me.timeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/timeline', keyArgs] as const
}

export function getMeTimelineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.timeline.get>>['error'], null>,
>(options: Parameters<typeof client.me.timeline.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeTimelineQueryKey>
  >({
    queryKey: getMeTimelineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.timeline.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.timeline.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.timeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeTimelineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.timeline.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.timeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeTimelineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeTopAnswerTagsQueryKey(
  options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/top-answer-tags', keyArgs] as const
}

export function getMeTopAnswerTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeTopAnswerTagsQueryKey>
  >({
    queryKey: getMeTopAnswerTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me['top-answer-tags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeTopAnswerTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTopAnswerTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeTopAnswerTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeTopAnswerTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTopAnswerTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeTopAnswerTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeTopQuestionTagsQueryKey(
  options: Parameters<(typeof client.me)['top-question-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/top-question-tags', keyArgs] as const
}

export function getMeTopQuestionTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me)['top-question-tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeTopQuestionTagsQueryKey>
  >({
    queryKey: getMeTopQuestionTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me['top-question-tags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeTopQuestionTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTopQuestionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-question-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeTopQuestionTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeTopQuestionTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeTopQuestionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-question-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeTopQuestionTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeWritePermissionsQueryKey(
  options: Parameters<(typeof client.me)['write-permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/write-permissions', keyArgs] as const
}

export function getMeWritePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.me)['write-permissions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeWritePermissionsQueryKey>
  >({
    queryKey: getMeWritePermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me['write-permissions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeWritePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeWritePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['write-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeWritePermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeWritePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeWritePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['write-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeWritePermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNotificationsUnreadQueryKey(
  options?: Parameters<typeof client.notifications.unread.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/unread', keyArgs] as const
}

export function getNotificationsUnreadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.unread.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.unread.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.unread.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsUnreadQueryKey>
  >({
    queryKey: getNotificationsUnreadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.unread.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.unread.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.unread.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationsUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.unread.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.unread.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationsUnreadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsQueryKey(options: Parameters<typeof client.posts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts', keyArgs] as const
}

export function getPostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(options: Parameters<typeof client.posts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsQueryKey>
  >({
    queryKey: getPostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosts<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosts<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsIdsQueryKey(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}', params, keyArgs] as const
}

export function getPostsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsIdsQueryKey>
  >({
    queryKey: getPostsIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsIdsCommentsQueryKey(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}/comments', params, keyArgs] as const
}

export function getPostsIdsCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostsIdsCommentsQueryKey>
  >({
    queryKey: getPostsIdsCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsIdsCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsIdsCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsIdsRevisionsQueryKey(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}/revisions', params, keyArgs] as const
}

export function getPostsIdsRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostsIdsRevisionsQueryKey>
  >({
    queryKey: getPostsIdsRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        .revisions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsIdsRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsIdsRevisionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsIdsRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsIdsRevisionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsIdsSuggestedEditsQueryKey(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}/suggested-edits', params, keyArgs] as const
}

export function getPostsIdsSuggestedEditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostsIdsSuggestedEditsQueryKey>
  >({
    queryKey: getPostsIdsSuggestedEditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        ['suggested-edits'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsIdsSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPostsIdsSuggestedEditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostsIdsSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdsSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPostsIdsSuggestedEditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPostsIdCommentsAddMutationKey() {
  return ['posts', '/posts/{id}/comments/add', 'POST'] as const
}

export function getPostPostsIdCommentsAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['comments']['add']['post']>[0]
      options: Parameters<ReturnType<typeof client.posts>['comments']['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostsIdCommentsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).comments.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostsIdCommentsAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['comments']['add']['post']>[0]
          options: Parameters<ReturnType<typeof client.posts>['comments']['add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostsIdCommentsAddMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPrivilegesQueryKey(options: Parameters<typeof client.privileges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['privileges', '/privileges', keyArgs] as const
}

export function getPrivilegesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privileges.get>>['error'], null>,
>(options: Parameters<typeof client.privileges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrivilegesQueryKey>
  >({
    queryKey: getPrivilegesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.privileges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privileges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPrivilegesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privileges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPrivilegesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsQueryKey(options: Parameters<typeof client.questions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions', keyArgs] as const
}

export function getQuestionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(options: Parameters<typeof client.questions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsQueryKey>
  >({
    queryKey: getQuestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.questions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsFeaturedQueryKey(
  options: Parameters<typeof client.questions.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/featured', keyArgs] as const
}

export function getQuestionsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.featured.get>>['error'], null>,
>(options: Parameters<typeof client.questions.featured.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.questions.featured.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsFeaturedQueryKey>
  >({
    queryKey: getQuestionsFeaturedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.questions.featured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.featured.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.questions.featured.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQuestionsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.featured.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.questions.featured.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQuestionsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsNoAnswersQueryKey(
  options: Parameters<(typeof client.questions)['no-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/no-answers', keyArgs] as const
}

export function getQuestionsNoAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.questions)['no-answers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsNoAnswersQueryKey>
  >({
    queryKey: getQuestionsNoAnswersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.questions['no-answers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsNoAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.questions)['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQuestionsNoAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsNoAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.questions)['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQuestionsNoAnswersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsUnansweredQueryKey(
  options: Parameters<typeof client.questions.unanswered.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/unanswered', keyArgs] as const
}

export function getQuestionsUnansweredQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.unanswered.get>>['error'], null>,
>(options: Parameters<typeof client.questions.unanswered.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.questions.unanswered.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsUnansweredQueryKey>
  >({
    queryKey: getQuestionsUnansweredQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.questions.unanswered.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.unanswered.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.questions.unanswered.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsUnansweredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.unanswered.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQuestionsUnansweredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.unanswered.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.questions.unanswered.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsUnansweredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.unanswered.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQuestionsUnansweredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsIdsQueryKey(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}', params, keyArgs] as const
}

export function getQuestionsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsIdsQueryKey>
  >({
    queryKey: getQuestionsIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .questions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQuestionsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQuestionsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsIdsAnswersQueryKey(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/answers', params, keyArgs] as const
}

export function getQuestionsIdsAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsIdsAnswersQueryKey>
  >({
    queryKey: getQuestionsIdsAnswersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .questions(params)
        .answers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsIdsAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getQuestionsIdsAnswersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuestionsIdsAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getQuestionsIdsAnswersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQuestionsIdsCommentsQueryKey(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/comments', params, keyArgs] as const
}

export function getQuestionsIdsCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsIdsCommentsQueryKey>
  >({
    queryKey: getQuestionsIdsCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .questions(params)
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getQuestionsIdsCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuestionsIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getQuestionsIdsCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQuestionsIdsLinkedQueryKey(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/linked', params, keyArgs] as const
}

export function getQuestionsIdsLinkedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsIdsLinkedQueryKey>
  >({
    queryKey: getQuestionsIdsLinkedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .questions(params)
        .linked.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsIdsLinked<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsLinkedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getQuestionsIdsLinkedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuestionsIdsLinked<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsLinkedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getQuestionsIdsLinkedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuestionsIdsRelatedQueryKey(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/related', params, keyArgs] as const
}

export function getQuestionsIdsRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsIdsRelatedQueryKey>
  >({
    queryKey: getQuestionsIdsRelatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .questions(params)
        .related.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsIdsRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getQuestionsIdsRelatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuestionsIdsRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getQuestionsIdsRelatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQuestionsIdsTimelineQueryKey(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/timeline', params, keyArgs] as const
}

export function getQuestionsIdsTimelineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuestionsIdsTimelineQueryKey>
  >({
    queryKey: getQuestionsIdsTimelineQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .questions(params)
        .timeline.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuestionsIdsTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getQuestionsIdsTimelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuestionsIdsTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.questions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuestionsIdsTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getQuestionsIdsTimelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRevisionsIdsQueryKey(
  params: Parameters<typeof client.revisions>[0],
  options: Parameters<ReturnType<typeof client.revisions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['revisions', '/revisions/{ids}', params, keyArgs] as const
}

export function getRevisionsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.revisions>[0],
  options: Parameters<ReturnType<typeof client.revisions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRevisionsIdsQueryKey>
  >({
    queryKey: getRevisionsIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .revisions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRevisionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.revisions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRevisionsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.revisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRevisionsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRevisionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.revisions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRevisionsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.revisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRevisionsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchAdvancedQueryKey(
  options: Parameters<typeof client.search.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/advanced', keyArgs] as const
}

export function getSearchAdvancedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.advanced.get>>['error'], null>,
>(options: Parameters<typeof client.search.advanced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchAdvancedQueryKey>
  >({
    queryKey: getSearchAdvancedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.advanced.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.advanced.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.advanced.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSimilarQueryKey(options: Parameters<typeof client.similar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['similar', '/similar', keyArgs] as const
}

export function getSimilarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similar.get>>['error'], null>,
>(options: Parameters<typeof client.similar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimilarQueryKey>
  >({
    queryKey: getSimilarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.similar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSimilar<
  TData = Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSimilarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSimilar<
  TData = Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSimilarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesQueryKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function getSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesQueryKey>
  >({
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuggestedEditsQueryKey(
  options: Parameters<(typeof client)['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggested-edits', '/suggested-edits', keyArgs] as const
}

export function getSuggestedEditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['suggested-edits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestedEditsQueryKey>
  >({
    queryKey: getSuggestedEditsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['suggested-edits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuggestedEditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuggestedEditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuggestedEditsIdsQueryKey(
  params: Parameters<(typeof client)['suggested-edits']>[0],
  options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggested-edits', '/suggested-edits/{ids}', params, keyArgs] as const
}

export function getSuggestedEditsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['suggested-edits']>[0],
  options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestedEditsIdsQueryKey>
  >({
    queryKey: getSuggestedEditsIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['suggested-edits'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestedEditsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['suggested-edits']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestedEditsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuggestedEditsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuggestedEditsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['suggested-edits']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestedEditsIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuggestedEditsIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsQueryKey(options: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options: Parameters<typeof client.tags.get>[0]) {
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
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsModeratorOnlyQueryKey(
  options: Parameters<(typeof client.tags)['moderator-only']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/moderator-only', keyArgs] as const
}

export function getTagsModeratorOnlyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.tags)['moderator-only']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsModeratorOnlyQueryKey>
  >({
    queryKey: getTagsModeratorOnlyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags['moderator-only'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsModeratorOnly<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsModeratorOnlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.tags)['moderator-only']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsModeratorOnlyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsModeratorOnly<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsModeratorOnlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.tags)['moderator-only']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsModeratorOnlyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsRequiredQueryKey(options: Parameters<typeof client.tags.required.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/required', keyArgs] as const
}

export function getTagsRequiredQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.required.get>>['error'], null>,
>(options: Parameters<typeof client.tags.required.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsRequiredQueryKey>
  >({
    queryKey: getTagsRequiredQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.required.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsRequired<
  TData = Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.required.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsRequiredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.required.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsRequiredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsRequired<
  TData = Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.required.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsRequiredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.required.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsRequiredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsSynonymsQueryKey(options: Parameters<typeof client.tags.synonyms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/synonyms', keyArgs] as const
}

export function getTagsSynonymsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.synonyms.get>>['error'], null>,
>(options: Parameters<typeof client.tags.synonyms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsSynonymsQueryKey>
  >({
    queryKey: getTagsSynonymsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.synonyms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsSynonyms<
  TData = Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.synonyms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.synonyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsSynonymsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsSynonyms<
  TData = Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.synonyms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.synonyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsSynonymsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagsFaqQueryKey(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/faq', params, keyArgs] as const
}

export function getTagsTagsFaqQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagsFaqQueryKey>
  >({
    queryKey: getTagsTagsFaqQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .faq.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagsFaq<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsFaqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsTagsFaqQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagsFaq<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsFaqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsTagsFaqQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagsInfoQueryKey(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/info', params, keyArgs] as const
}

export function getTagsTagsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagsInfoQueryKey>
  >({
    queryKey: getTagsTagsInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagsInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsTagsInfoQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagsInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsTagsInfoQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagsRelatedQueryKey(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/related', params, keyArgs] as const
}

export function getTagsTagsRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagsRelatedQueryKey>
  >({
    queryKey: getTagsTagsRelatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .related.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagsRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsTagsRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagsRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsTagsRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagsSynonymsQueryKey(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/synonyms', params, keyArgs] as const
}

export function getTagsTagsSynonymsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagsSynonymsQueryKey>
  >({
    queryKey: getTagsTagsSynonymsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .synonyms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagsSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsTagsSynonymsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagsSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsTagsSynonymsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagsWikisQueryKey(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/wikis', params, keyArgs] as const
}

export function getTagsTagsWikisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagsWikisQueryKey>
  >({
    queryKey: getTagsTagsWikisQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .wikis.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagsWikis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsWikisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsTagsWikisQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagsWikis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagsWikisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsTagsWikisQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagTopAnswerersPeriodQueryKey(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-answerers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag}/top-answerers/{period}', params, params2, keyArgs] as const
}

export function getTagsTagTopAnswerersPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-answerers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagTopAnswerersPeriodQueryKey>
  >({
    queryKey: getTagsTagTopAnswerersPeriodQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        ['top-answerers'](params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagTopAnswerersPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-answerers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagTopAnswerersPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTagsTagTopAnswerersPeriodQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsTagTopAnswerersPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-answerers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagTopAnswerersPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTagsTagTopAnswerersPeriodQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsTagTopAskersPeriodQueryKey(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-askers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag}/top-askers/{period}', params, params2, keyArgs] as const
}

export function getTagsTagTopAskersPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-askers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagTopAskersPeriodQueryKey>
  >({
    queryKey: getTagsTagTopAskersPeriodQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        ['top-askers'](params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagTopAskersPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-askers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagTopAskersPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTagsTagTopAskersPeriodQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsTagTopAskersPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  params2: Parameters<ReturnType<typeof client.tags>['top-askers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagTopAskersPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTagsTagTopAskersPeriodQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersModeratorsQueryKey(
  options: Parameters<typeof client.users.moderators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/moderators', keyArgs] as const
}

export function getUsersModeratorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.get>>['error'], null>,
>(options: Parameters<typeof client.users.moderators.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersModeratorsQueryKey>
  >({
    queryKey: getUsersModeratorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.moderators.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersModerators<
  TData = Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersModeratorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersModerators<
  TData = Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersModeratorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersModeratorsElectedQueryKey(
  options: Parameters<typeof client.users.moderators.elected.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/moderators/elected', keyArgs] as const
}

export function getUsersModeratorsElectedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.elected.get>>['error'], null>,
>(options: Parameters<typeof client.users.moderators.elected.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersModeratorsElectedQueryKey>
  >({
    queryKey: getUsersModeratorsElectedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.moderators.elected.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersModeratorsElected<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.elected.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersModeratorsElectedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.elected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersModeratorsElectedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersModeratorsElected<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.elected.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersModeratorsElectedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.elected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersModeratorsElectedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}', params, keyArgs] as const
}

export function getUsersIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsQueryKey>
  >({
    queryKey: getUsersIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsAnswersQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/answers', params, keyArgs] as const
}

export function getUsersIdsAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsAnswersQueryKey>
  >({
    queryKey: getUsersIdsAnswersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .answers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsAnswersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsAnswersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsAssociatedQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/associated', params, keyArgs] as const
}

export function getUsersIdsAssociatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsAssociatedQueryKey>
  >({
    queryKey: getUsersIdsAssociatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .associated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsAssociated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsAssociatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdsAssociatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsAssociated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsAssociatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdsAssociatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsBadgesQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/badges', params, keyArgs] as const
}

export function getUsersIdsBadgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsBadgesQueryKey>
  >({
    queryKey: getUsersIdsBadgesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .badges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsBadgesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsBadgesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsCommentsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/comments', params, keyArgs] as const
}

export function getUsersIdsCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsCommentsQueryKey>
  >({
    queryKey: getUsersIdsCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsCommentsToidQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/comments/{toid}', params, params2, keyArgs] as const
}

export function getUsersIdsCommentsToidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsCommentsToidQueryKey>
  >({
    queryKey: getUsersIdsCommentsToidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsCommentsToid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsCommentsToidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsCommentsToidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsCommentsToid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsCommentsToidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsCommentsToidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsFavoritesQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/favorites', params, keyArgs] as const
}

export function getUsersIdsFavoritesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsFavoritesQueryKey>
  >({
    queryKey: getUsersIdsFavoritesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .favorites.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsFavoritesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsFavoritesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsMentionedQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/mentioned', params, keyArgs] as const
}

export function getUsersIdsMentionedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsMentionedQueryKey>
  >({
    queryKey: getUsersIdsMentionedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .mentioned.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsMentioned<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsMentionedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsMentionedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsMentioned<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsMentionedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsMentionedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsMergesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/merges', params, keyArgs] as const
}

export function getUsersIdsMergesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsMergesQueryKey>
  >({
    queryKey: getUsersIdsMergesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .merges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsMerges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsMergesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdsMergesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsMerges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsMergesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdsMergesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsQuestionsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions', params, keyArgs] as const
}

export function getUsersIdsQuestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsQuestionsQueryKey>
  >({
    queryKey: getUsersIdsQuestionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .questions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsQuestionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsQuestionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsQuestionsFeaturedQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/featured', params, keyArgs] as const
}

export function getUsersIdsQuestionsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsQuestionsFeaturedQueryKey>
  >({
    queryKey: getUsersIdsQuestionsFeaturedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .questions.featured.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsQuestionsFeaturedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsQuestionsFeaturedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsNoAnswersQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/no-answers', params, keyArgs] as const
}

export function getUsersIdsQuestionsNoAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsQuestionsNoAnswersQueryKey>
  >({
    queryKey: getUsersIdsQuestionsNoAnswersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .questions['no-answers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsNoAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsQuestionsNoAnswersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsNoAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsQuestionsNoAnswersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsUnacceptedQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/unaccepted', params, keyArgs] as const
}

export function getUsersIdsQuestionsUnacceptedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsQuestionsUnacceptedQueryKey>
  >({
    queryKey: getUsersIdsQuestionsUnacceptedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .questions.unaccepted.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsQuestionsUnaccepted<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsUnacceptedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsQuestionsUnacceptedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsQuestionsUnaccepted<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsUnacceptedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsQuestionsUnacceptedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsUnansweredQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/unanswered', params, keyArgs] as const
}

export function getUsersIdsQuestionsUnansweredQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsQuestionsUnansweredQueryKey>
  >({
    queryKey: getUsersIdsQuestionsUnansweredQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .questions.unanswered.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsUnansweredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsQuestionsUnansweredQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsQuestionsUnansweredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsQuestionsUnansweredQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsReputationQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/reputation', params, keyArgs] as const
}

export function getUsersIdsReputationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsReputationQueryKey>
  >({
    queryKey: getUsersIdsReputationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .reputation.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsReputation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsReputationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsReputationQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsReputation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsReputationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsReputationQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsReputationHistoryQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/reputation-history', params, keyArgs] as const
}

export function getUsersIdsReputationHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsReputationHistoryQueryKey>
  >({
    queryKey: getUsersIdsReputationHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['reputation-history'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsReputationHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsReputationHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsReputationHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsReputationHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsReputationHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsReputationHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsSuggestedEditsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/suggested-edits', params, keyArgs] as const
}

export function getUsersIdsSuggestedEditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsSuggestedEditsQueryKey>
  >({
    queryKey: getUsersIdsSuggestedEditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['suggested-edits'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdsSuggestedEditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdsSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsSuggestedEditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdsSuggestedEditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdsTagsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/tags', params, keyArgs] as const
}

export function getUsersIdsTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsTagsQueryKey>
  >({
    queryKey: getUsersIdsTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsTagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsTagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdsTimelineQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/timeline', params, keyArgs] as const
}

export function getUsersIdsTimelineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdsTimelineQueryKey>
  >({
    queryKey: getUsersIdsTimelineQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .timeline.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdsTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdsTimelineQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdsTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdsTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdsTimelineQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdInboxQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/inbox', params, keyArgs] as const
}

export function getUsersIdInboxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdInboxQueryKey>
  >({
    queryKey: getUsersIdInboxQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .inbox.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdInbox<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdInboxQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdInbox<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdInboxQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdInboxUnreadQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/inbox/unread', params, keyArgs] as const
}

export function getUsersIdInboxUnreadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdInboxUnreadQueryKey>
  >({
    queryKey: getUsersIdInboxUnreadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .inbox.unread.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdInboxUnread<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdInboxUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdInboxUnreadQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdInboxUnread<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdInboxUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdInboxUnreadQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdNotificationsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/notifications', params, keyArgs] as const
}

export function getUsersIdNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdNotificationsQueryKey>
  >({
    queryKey: getUsersIdNotificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .notifications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdNotificationsUnreadQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/notifications/unread', params, keyArgs] as const
}

export function getUsersIdNotificationsUnreadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdNotificationsUnreadQueryKey>
  >({
    queryKey: getUsersIdNotificationsUnreadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .notifications.unread.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdNotificationsUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdNotificationsUnreadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdNotificationsUnreadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdNotificationsUnreadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdPrivilegesQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/privileges', params, keyArgs] as const
}

export function getUsersIdPrivilegesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdPrivilegesQueryKey>
  >({
    queryKey: getUsersIdPrivilegesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .privileges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdPrivileges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdPrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdPrivilegesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdPrivileges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdPrivilegesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdPrivilegesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdReputationHistoryFullQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/reputation-history/full', params, keyArgs] as const
}

export function getUsersIdReputationHistoryFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdReputationHistoryFullQueryKey>
  >({
    queryKey: getUsersIdReputationHistoryFullQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['reputation-history'].full.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdReputationHistoryFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdReputationHistoryFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdReputationHistoryFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdReputationHistoryFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdReputationHistoryFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdReputationHistoryFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdTagsTagsTopAnswersQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/tags/{tags}/top-answers', params, params2, keyArgs] as const
}

export function getUsersIdTagsTagsTopAnswersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdTagsTagsTopAnswersQueryKey>
  >({
    queryKey: getUsersIdTagsTagsTopAnswersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tags(params2)
        ['top-answers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdTagsTagsTopAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTagsTagsTopAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdTagsTagsTopAnswersQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdTagsTagsTopAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTagsTagsTopAnswersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdTagsTagsTopAnswersQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdTagsTagsTopQuestionsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/tags/{tags}/top-questions', params, params2, keyArgs] as const
}

export function getUsersIdTagsTagsTopQuestionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdTagsTagsTopQuestionsQueryKey>
  >({
    queryKey: getUsersIdTagsTagsTopQuestionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tags(params2)
        ['top-questions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdTagsTagsTopQuestions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTagsTagsTopQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdTagsTagsTopQuestionsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdTagsTagsTopQuestions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTagsTagsTopQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdTagsTagsTopQuestionsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdTopAnswerTagsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/top-answer-tags', params, keyArgs] as const
}

export function getUsersIdTopAnswerTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdTopAnswerTagsQueryKey>
  >({
    queryKey: getUsersIdTopAnswerTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['top-answer-tags'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdTopAnswerTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTopAnswerTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdTopAnswerTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdTopAnswerTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTopAnswerTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdTopAnswerTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdTopQuestionTagsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/top-question-tags', params, keyArgs] as const
}

export function getUsersIdTopQuestionTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdTopQuestionTagsQueryKey>
  >({
    queryKey: getUsersIdTopQuestionTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['top-question-tags'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdTopQuestionTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTopQuestionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdTopQuestionTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdTopQuestionTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdTopQuestionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdTopQuestionTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdWritePermissionsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/write-permissions', params, keyArgs] as const
}

export function getUsersIdWritePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdWritePermissionsQueryKey>
  >({
    queryKey: getUsersIdWritePermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['write-permissions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdWritePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWritePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersIdWritePermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdWritePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWritePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersIdWritePermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
