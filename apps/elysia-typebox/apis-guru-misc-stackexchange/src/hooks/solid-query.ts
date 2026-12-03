import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAccessTokensAccessTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['access-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccessTokensAccessTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccessTokensAccessTokensQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccessTokensAccessTokensInvalidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['access-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccessTokensAccessTokensInvalidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccessTokensAccessTokensInvalidateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.answers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.answers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAnswersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAnswersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.answers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnswersIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAnswersIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAnswersIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.answers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnswersIdsCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAnswersIdsCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppsAccessTokensDeAuthenticate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAccessTokensDeAuthenticateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAccessTokensDeAuthenticateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBadges<
  TData = Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBadgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadgesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBadgesName<
  TData = Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.name.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBadgesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadgesNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBadgesRecipients<
  TData = Extract<
    Awaited<ReturnType<typeof client.badges.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.recipients.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.badges.recipients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBadgesRecipientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.recipients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadgesRecipientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBadgesTags<
  TData = Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.tags.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBadgesTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadgesTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBadgesIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.badges>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBadgesIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBadgesIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createBadgesIdsRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.badges>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBadgesIdsRecipientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBadgesIdsRecipientsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCommentsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.comments>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCommentsIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostCommentsIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsIdDeleteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostCommentsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsIdEditMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createErrors<
  TData = Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.errors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getErrorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.errors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getErrorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createErrorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.errors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getErrorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.errors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getErrorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFiltersCreate<
  TData = Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.create.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFiltersCreateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.filters.create.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFiltersCreateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFiltersFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.filters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFiltersFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.filters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFiltersFiltersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createInbox<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInboxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInboxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.unread.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInboxUnreadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.unread.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInboxUnreadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.answers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.answers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeAnswersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeAssociated<
  TData = Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.associated.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeAssociatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.associated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeAssociatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeBadges<
  TData = Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.badges.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeBadgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.badges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeBadgesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeComments<
  TData = Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.comments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeCommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeCommentsToId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.comments>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeCommentsToIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeCommentsToIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMeFavorites<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFavoritesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.favorites.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeFavoritesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeInbox<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeInboxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeInboxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.unread.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeInboxUnreadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.unread.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeInboxUnreadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeMentioned<
  TData = Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.mentioned.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeMentionedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.mentioned.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeMentionedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeMerges<
  TData = Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.merges.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeMergesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.merges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeMergesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.unread.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeNotificationsUnreadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.unread.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeNotificationsUnreadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.privileges.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMePrivilegesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.privileges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMePrivilegesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeQuestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.featured.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.questions.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeQuestionsFeaturedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.featured.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeQuestionsFeaturedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeQuestionsNoAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeQuestionsNoAnswersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeQuestionsUnaccepted<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeQuestionsUnacceptedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unaccepted.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeQuestionsUnacceptedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.unanswered.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeQuestionsUnansweredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unanswered.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeQuestionsUnansweredQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeReputation<
  TData = Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.reputation.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeReputationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.reputation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeReputationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeReputationHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeReputationHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeReputationHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeReputationHistoryFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeReputationHistoryFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeReputationHistoryFullQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeSuggestedEditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['suggested-edits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeSuggestedEditsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeTags<
  TData = Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tags.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeTagsTagsTopAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeTagsTagsTopAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMeTagsTagsTopAnswersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMeTagsTagsTopQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeTagsTagsTopQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMeTagsTagsTopQuestionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMeTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.timeline.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeTimelineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.timeline.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeTimelineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeTopAnswerTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeTopAnswerTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeTopAnswerTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeTopQuestionTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeTopQuestionTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-question-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeTopQuestionTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMeWritePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeWritePermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['write-permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeWritePermissionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.unread.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.unread.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.unread.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsUnreadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.unread.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsUnreadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPosts<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.posts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPostsIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostsIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.posts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostsIdsCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPostsIdsCommentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostsIdsRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.posts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostsIdsRevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPostsIdsRevisionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostsIdsSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.posts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostsIdsSuggestedEditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPostsIdsSuggestedEditsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPostsIdCommentsAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.posts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostsIdCommentsAddMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privileges.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPrivilegesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.privileges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPrivilegesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.featured.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.questions.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsFeaturedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.featured.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuestionsFeaturedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsNoAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.questions)['no-answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuestionsNoAnswersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<typeof client.questions.unanswered.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.unanswered.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.questions.unanswered.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsUnansweredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.unanswered.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuestionsUnansweredQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createQuestionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.questions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuestionsIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createQuestionsIdsAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.questions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsIdsAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuestionsIdsAnswersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createQuestionsIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.questions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsIdsCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuestionsIdsCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createQuestionsIdsLinked<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.questions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsIdsLinkedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuestionsIdsLinkedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createQuestionsIdsRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.questions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsIdsRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuestionsIdsRelatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createQuestionsIdsTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.questions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuestionsIdsTimelineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getQuestionsIdsTimelineQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRevisionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.revisions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRevisionsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.revisions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRevisionsIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSearchAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.advanced.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchAdvancedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.advanced.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchAdvancedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSimilar<
  TData = Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similar.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similar.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSimilarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSitesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSitesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSuggestedEditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['suggested-edits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSuggestedEditsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSuggestedEditsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['suggested-edits']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSuggestedEditsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSuggestedEditsIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options: () => {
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
    options: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTagsModeratorOnly<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsModeratorOnlyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.tags)['moderator-only']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsModeratorOnlyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTagsRequired<
  TData = Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.required.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsRequiredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.required.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsRequiredQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTagsSynonyms<
  TData = Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.synonyms.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsSynonymsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.synonyms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsSynonymsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTagsTagsFaq<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagsFaqQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsTagsFaqQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTagsTagsInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagsInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsTagsInfoQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTagsTagsRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagsRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsTagsRelatedQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTagsTagsSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagsSynonymsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsTagsSynonymsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTagsTagsWikis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagsWikisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsTagsWikisQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTagsTagTopAnswerersPeriod<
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
  params: () => Parameters<typeof client.tags>[0],
  params2: () => Parameters<ReturnType<typeof client.tags>['top-answerers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagTopAnswerersPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTagsTagTopAnswerersPeriodQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTagsTagTopAskersPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tags>[0],
  params2: () => Parameters<ReturnType<typeof client.tags>['top-askers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsTagTopAskersPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTagsTagTopAskersPeriodQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUsersModerators<
  TData = Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersModeratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersModeratorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUsersModeratorsElected<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.elected.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersModeratorsElectedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.elected.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersModeratorsElectedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUsersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsAnswersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsAssociated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsAssociatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdsAssociatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsBadgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsBadgesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsCommentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsCommentsToid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['comments']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsCommentsToidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsCommentsToidQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsFavoritesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsFavoritesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsMentioned<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsMentionedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsMentionedQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsMerges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsMergesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdsMergesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsQuestionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsQuestionsFeatured<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsQuestionsFeaturedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsQuestionsFeaturedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsQuestionsNoAnswers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsQuestionsNoAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsQuestionsNoAnswersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsQuestionsUnaccepted<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsQuestionsUnacceptedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsQuestionsUnacceptedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsQuestionsUnanswered<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsQuestionsUnansweredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsQuestionsUnansweredQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsReputation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsReputationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsReputationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsReputationHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsReputationHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsReputationHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsSuggestedEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsSuggestedEditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdsSuggestedEditsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdsTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsTagsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdsTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdsTimelineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdsTimelineQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdInbox<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdInboxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdInboxQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdInboxUnread<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdInboxUnreadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdInboxUnreadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdNotificationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdNotificationsUnread<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdNotificationsUnreadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdNotificationsUnreadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdPrivileges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdPrivilegesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersIdPrivilegesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdReputationHistoryFull<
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
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdReputationHistoryFullQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdReputationHistoryFullQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdTagsTagsTopAnswers<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdTagsTagsTopAnswersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdTagsTagsTopAnswersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdTagsTagsTopQuestions<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['tags']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdTagsTagsTopQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdTagsTagsTopQuestionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdTopAnswerTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdTopAnswerTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdTopAnswerTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdTopQuestionTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdTopQuestionTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdTopQuestionTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdWritePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdWritePermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsersIdWritePermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
