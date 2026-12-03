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
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access-tokens', '/access-tokens/{accessTokens}', toValue(params), keyArgs] as const
}

export function getAccessTokensAccessTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccessTokensAccessTokensQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['access-tokens'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-tokens']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccessTokensAccessTokensQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccessTokensAccessTokensQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['access-tokens'](toValue(params)).get({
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

export function getAccessTokensAccessTokensInvalidateQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'access-tokens',
    '/access-tokens/{accessTokens}/invalidate',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccessTokensAccessTokensInvalidateQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccessTokensAccessTokensInvalidateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['access-tokens'](toValue(params)).invalidate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-tokens']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-tokens']>['invalidate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccessTokensAccessTokensInvalidateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccessTokensAccessTokensInvalidateQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['access-tokens'](toValue(params)).invalidate.get({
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

export function getAnswersQueryKey(options: Parameters<typeof client.answers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['answers', '/answers', keyArgs] as const
}

export function getAnswersQueryOptions(options: Parameters<typeof client.answers.get>[0]) {
  return {
    queryKey: getAnswersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.answers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.answers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.answers.get>>, { error: null }>['data'],
          ReturnType<typeof getAnswersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.answers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnswersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.answers.get({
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

export function getAnswersIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.answers>[0]>,
  options: Parameters<ReturnType<typeof client.answers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['answers', '/answers/{ids}', toValue(params), keyArgs] as const
}

export function getAnswersIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.answers>[0]>,
  options: Parameters<ReturnType<typeof client.answers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnswersIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .answers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnswersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.answers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.answers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnswersIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnswersIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .answers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnswersIdsCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.answers>[0]>,
  options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['answers', '/answers/{ids}/comments', toValue(params), keyArgs] as const
}

export function getAnswersIdsCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.answers>[0]>,
  options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnswersIdsCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .answers(toValue(params))
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.answers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.answers>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnswersIdsCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.answers>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnswersIdsCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .answers(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAccessTokensDeAuthenticateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{accessTokens}/de-authenticate', toValue(params), keyArgs] as const
}

export function getAppsAccessTokensDeAuthenticateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['de-authenticate']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAccessTokensDeAuthenticateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        ['de-authenticate'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['de-authenticate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAccessTokensDeAuthenticateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppsAccessTokensDeAuthenticateQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          ['de-authenticate'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBadgesQueryKey(options: Parameters<typeof client.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges', keyArgs] as const
}

export function getBadgesQueryOptions(options: Parameters<typeof client.badges.get>[0]) {
  return {
    queryKey: getBadgesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.badges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBadges<
  TData = Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.badges.get>>, { error: null }>['data'],
          ReturnType<typeof getBadgesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBadgesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.badges.get({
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

export function getBadgesNameQueryKey(options: Parameters<typeof client.badges.name.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/name', keyArgs] as const
}

export function getBadgesNameQueryOptions(options: Parameters<typeof client.badges.name.get>[0]) {
  return {
    queryKey: getBadgesNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.badges.name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBadgesName<
  TData = Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.badges.name.get>>, { error: null }>['data'],
          ReturnType<typeof getBadgesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBadgesNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.badges.name.get({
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

export function getBadgesRecipientsQueryKey(
  options: Parameters<typeof client.badges.recipients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/recipients', keyArgs] as const
}

export function getBadgesRecipientsQueryOptions(
  options: Parameters<typeof client.badges.recipients.get>[0],
) {
  return {
    queryKey: getBadgesRecipientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.badges.recipients.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.badges.recipients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.badges.recipients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBadgesRecipientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.recipients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBadgesRecipientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.badges.recipients.get({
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

export function getBadgesTagsQueryKey(options: Parameters<typeof client.badges.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/tags', keyArgs] as const
}

export function getBadgesTagsQueryOptions(options: Parameters<typeof client.badges.tags.get>[0]) {
  return {
    queryKey: getBadgesTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.badges.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBadgesTags<
  TData = Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.badges.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.badges.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getBadgesTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.badges.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBadgesTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.badges.tags.get({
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

export function getBadgesIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.badges>[0]>,
  options: Parameters<ReturnType<typeof client.badges>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/{ids}', toValue(params), keyArgs] as const
}

export function getBadgesIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.badges>[0]>,
  options: Parameters<ReturnType<typeof client.badges>['get']>[0],
) {
  return {
    queryKey: computed(() => getBadgesIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .badges(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBadgesIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.badges>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.badges>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBadgesIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.badges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBadgesIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .badges(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBadgesIdsRecipientsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.badges>[0]>,
  options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['badges', '/badges/{ids}/recipients', toValue(params), keyArgs] as const
}

export function getBadgesIdsRecipientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.badges>[0]>,
  options: Parameters<ReturnType<typeof client.badges>['recipients']['get']>[0],
) {
  return {
    queryKey: computed(() => getBadgesIdsRecipientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .badges(toValue(params))
        .recipients.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.badges>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.badges>['recipients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBadgesIdsRecipientsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBadgesIdsRecipientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .badges(toValue(params))
          .recipients.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommentsQueryKey(options: Parameters<typeof client.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments', keyArgs] as const
}

export function getCommentsQueryOptions(options: Parameters<typeof client.comments.get>[0]) {
  return {
    queryKey: getCommentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
          ReturnType<typeof getCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comments.get({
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

export function getCommentsIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/{ids}', toValue(params), keyArgs] as const
}

export function getCommentsIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommentsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).delete.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).edit.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getErrorsQueryOptions(options?: Parameters<typeof client.errors.get>[0]) {
  return {
    queryKey: getErrorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.errors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useErrors<
  TData = Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.errors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.errors.get>>, { error: null }>['data'],
          ReturnType<typeof getErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.errors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getErrorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.errors.get({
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

export function getErrorsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.errors>[0]>) {
  return ['errors', '/errors/{id}', toValue(params)] as const
}

export function getErrorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.errors>[0]>,
  options?: Parameters<ReturnType<typeof client.errors>['get']>[0],
) {
  return {
    queryKey: computed(() => getErrorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .errors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useErrorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.errors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.errors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getErrorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.errors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getErrorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .errors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsQueryKey(options: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getFiltersCreateQueryKey(
  options?: Parameters<typeof client.filters.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['filters', '/filters/create', keyArgs] as const
}

export function getFiltersCreateQueryOptions(
  options?: Parameters<typeof client.filters.create.get>[0],
) {
  return {
    queryKey: getFiltersCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.filters.create.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFiltersCreate<
  TData = Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filters.create.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.filters.create.get>>, { error: null }>['data'],
          ReturnType<typeof getFiltersCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.filters.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFiltersCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.filters.create.get({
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

export function getFiltersFiltersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.filters>[0]>,
) {
  return ['filters', '/filters/{filters}', toValue(params)] as const
}

export function getFiltersFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.filters>[0]>,
  options?: Parameters<ReturnType<typeof client.filters>['get']>[0],
) {
  return {
    queryKey: computed(() => getFiltersFiltersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .filters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFiltersFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.filters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.filters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiltersFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFiltersFiltersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .filters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboxQueryKey(options?: Parameters<typeof client.inbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox', '/inbox', keyArgs] as const
}

export function getInboxQueryOptions(options?: Parameters<typeof client.inbox.get>[0]) {
  return {
    queryKey: getInboxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inbox.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInbox<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inbox.get>>, { error: null }>['data'],
          ReturnType<typeof getInboxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInboxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inbox.get({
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

export function getInboxUnreadQueryKey(options?: Parameters<typeof client.inbox.unread.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox', '/inbox/unread', keyArgs] as const
}

export function getInboxUnreadQueryOptions(
  options?: Parameters<typeof client.inbox.unread.get>[0],
) {
  return {
    queryKey: getInboxUnreadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inbox.unread.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox.unread.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inbox.unread.get>>, { error: null }>['data'],
          ReturnType<typeof getInboxUnreadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInboxUnreadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inbox.unread.get({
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

export function getInfoQueryKey(options: Parameters<typeof client.info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info', keyArgs] as const
}

export function getInfoQueryOptions(options: Parameters<typeof client.info.get>[0]) {
  return {
    queryKey: getInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.get({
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

export function getMeQueryKey(options: Parameters<typeof client.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me', keyArgs] as const
}

export function getMeQueryOptions(options: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getMeAnswersQueryKey(options: Parameters<typeof client.me.answers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/answers', keyArgs] as const
}

export function getMeAnswersQueryOptions(options: Parameters<typeof client.me.answers.get>[0]) {
  return {
    queryKey: getMeAnswersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.answers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeAnswers<
  TData = Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.answers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.answers.get>>, { error: null }>['data'],
          ReturnType<typeof getMeAnswersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.answers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeAnswersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.answers.get({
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

export function getMeAssociatedQueryKey(options?: Parameters<typeof client.me.associated.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/associated', keyArgs] as const
}

export function getMeAssociatedQueryOptions(
  options?: Parameters<typeof client.me.associated.get>[0],
) {
  return {
    queryKey: getMeAssociatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.associated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeAssociated<
  TData = Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.associated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.associated.get>>, { error: null }>['data'],
          ReturnType<typeof getMeAssociatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.associated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeAssociatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.associated.get({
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

export function getMeBadgesQueryKey(options: Parameters<typeof client.me.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/badges', keyArgs] as const
}

export function getMeBadgesQueryOptions(options: Parameters<typeof client.me.badges.get>[0]) {
  return {
    queryKey: getMeBadgesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.badges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeBadges<
  TData = Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.badges.get>>, { error: null }>['data'],
          ReturnType<typeof getMeBadgesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeBadgesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.badges.get({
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

export function getMeCommentsQueryKey(options: Parameters<typeof client.me.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/comments', keyArgs] as const
}

export function getMeCommentsQueryOptions(options: Parameters<typeof client.me.comments.get>[0]) {
  return {
    queryKey: getMeCommentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeComments<
  TData = Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.comments.get>>, { error: null }>['data'],
          ReturnType<typeof getMeCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeCommentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.comments.get({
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

export function getMeCommentsToIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.me.comments>[0]>,
  options: Parameters<ReturnType<typeof client.me.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/comments/{toId}', toValue(params), keyArgs] as const
}

export function getMeCommentsToIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.me.comments>[0]>,
  options: Parameters<ReturnType<typeof client.me.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getMeCommentsToIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.comments>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeCommentsToIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.me.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMeCommentsToIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMeFavoritesQueryKey(options: Parameters<typeof client.me.favorites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/favorites', keyArgs] as const
}

export function getMeFavoritesQueryOptions(options: Parameters<typeof client.me.favorites.get>[0]) {
  return {
    queryKey: getMeFavoritesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.favorites.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeFavorites<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.favorites.get>>, { error: null }>['data'],
          ReturnType<typeof getMeFavoritesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.favorites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeFavoritesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.favorites.get({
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

export function getMeInboxQueryKey(options: Parameters<typeof client.me.inbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/inbox', keyArgs] as const
}

export function getMeInboxQueryOptions(options: Parameters<typeof client.me.inbox.get>[0]) {
  return {
    queryKey: getMeInboxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.inbox.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeInbox<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.inbox.get>>, { error: null }>['data'],
          ReturnType<typeof getMeInboxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeInboxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.inbox.get({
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

export function getMeInboxUnreadQueryKey(
  options: Parameters<typeof client.me.inbox.unread.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/inbox/unread', keyArgs] as const
}

export function getMeInboxUnreadQueryOptions(
  options: Parameters<typeof client.me.inbox.unread.get>[0],
) {
  return {
    queryKey: getMeInboxUnreadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.inbox.unread.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeInboxUnread<
  TData = Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.inbox.unread.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.inbox.unread.get>>, { error: null }>['data'],
          ReturnType<typeof getMeInboxUnreadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.inbox.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeInboxUnreadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.inbox.unread.get({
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

export function getMeMentionedQueryKey(options: Parameters<typeof client.me.mentioned.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/mentioned', keyArgs] as const
}

export function getMeMentionedQueryOptions(options: Parameters<typeof client.me.mentioned.get>[0]) {
  return {
    queryKey: getMeMentionedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.mentioned.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeMentioned<
  TData = Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.mentioned.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.mentioned.get>>, { error: null }>['data'],
          ReturnType<typeof getMeMentionedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.mentioned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeMentionedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.mentioned.get({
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

export function getMeMergesQueryKey(options?: Parameters<typeof client.me.merges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/merges', keyArgs] as const
}

export function getMeMergesQueryOptions(options?: Parameters<typeof client.me.merges.get>[0]) {
  return {
    queryKey: getMeMergesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.merges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeMerges<
  TData = Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.merges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.merges.get>>, { error: null }>['data'],
          ReturnType<typeof getMeMergesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.merges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeMergesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.merges.get({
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

export function getMeNotificationsQueryKey(
  options: Parameters<typeof client.me.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/notifications', keyArgs] as const
}

export function getMeNotificationsQueryOptions(
  options: Parameters<typeof client.me.notifications.get>[0],
) {
  return {
    queryKey: getMeNotificationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.notifications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.notifications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.notifications.get>>, { error: null }>['data'],
          ReturnType<typeof getMeNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeNotificationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.notifications.get({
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

export function getMeNotificationsUnreadQueryKey(
  options: Parameters<typeof client.me.notifications.unread.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/notifications/unread', keyArgs] as const
}

export function getMeNotificationsUnreadQueryOptions(
  options: Parameters<typeof client.me.notifications.unread.get>[0],
) {
  return {
    queryKey: getMeNotificationsUnreadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.notifications.unread.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.notifications.unread.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeNotificationsUnreadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.notifications.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeNotificationsUnreadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.notifications.unread.get({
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

export function getMePrivilegesQueryKey(options: Parameters<typeof client.me.privileges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/privileges', keyArgs] as const
}

export function getMePrivilegesQueryOptions(
  options: Parameters<typeof client.me.privileges.get>[0],
) {
  return {
    queryKey: getMePrivilegesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.privileges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.privileges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.privileges.get>>, { error: null }>['data'],
          ReturnType<typeof getMePrivilegesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMePrivilegesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.privileges.get({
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

export function getMeQuestionsQueryKey(options: Parameters<typeof client.me.questions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions', keyArgs] as const
}

export function getMeQuestionsQueryOptions(options: Parameters<typeof client.me.questions.get>[0]) {
  return {
    queryKey: getMeQuestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.questions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.questions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.questions.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQuestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.questions.get({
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

export function getMeQuestionsFeaturedQueryKey(
  options: Parameters<typeof client.me.questions.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/featured', keyArgs] as const
}

export function getMeQuestionsFeaturedQueryOptions(
  options: Parameters<typeof client.me.questions.featured.get>[0],
) {
  return {
    queryKey: getMeQuestionsFeaturedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.questions.featured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.questions.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.questions.featured.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeQuestionsFeaturedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQuestionsFeaturedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.questions.featured.get({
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

export function getMeQuestionsNoAnswersQueryKey(
  options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/no-answers', keyArgs] as const
}

export function getMeQuestionsNoAnswersQueryOptions(
  options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0],
) {
  return {
    queryKey: getMeQuestionsNoAnswersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.questions['no-answers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me.questions)['no-answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeQuestionsNoAnswersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me.questions)['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQuestionsNoAnswersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.questions['no-answers'].get({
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

export function getMeQuestionsUnacceptedQueryKey(
  options: Parameters<typeof client.me.questions.unaccepted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/unaccepted', keyArgs] as const
}

export function getMeQuestionsUnacceptedQueryOptions(
  options: Parameters<typeof client.me.questions.unaccepted.get>[0],
) {
  return {
    queryKey: getMeQuestionsUnacceptedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.questions.unaccepted.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.questions.unaccepted.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeQuestionsUnacceptedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unaccepted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQuestionsUnacceptedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.questions.unaccepted.get({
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

export function getMeQuestionsUnansweredQueryKey(
  options: Parameters<typeof client.me.questions.unanswered.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/questions/unanswered', keyArgs] as const
}

export function getMeQuestionsUnansweredQueryOptions(
  options: Parameters<typeof client.me.questions.unanswered.get>[0],
) {
  return {
    queryKey: getMeQuestionsUnansweredQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.questions.unanswered.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.questions.unanswered.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeQuestionsUnansweredQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.questions.unanswered.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQuestionsUnansweredQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.questions.unanswered.get({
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

export function getMeReputationQueryKey(options: Parameters<typeof client.me.reputation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/reputation', keyArgs] as const
}

export function getMeReputationQueryOptions(
  options: Parameters<typeof client.me.reputation.get>[0],
) {
  return {
    queryKey: getMeReputationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.reputation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeReputation<
  TData = Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.reputation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.reputation.get>>, { error: null }>['data'],
          ReturnType<typeof getMeReputationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.reputation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeReputationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.reputation.get({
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

export function getMeReputationHistoryQueryKey(
  options: Parameters<(typeof client.me)['reputation-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/reputation-history', keyArgs] as const
}

export function getMeReputationHistoryQueryOptions(
  options: Parameters<(typeof client.me)['reputation-history']['get']>[0],
) {
  return {
    queryKey: getMeReputationHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me['reputation-history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me)['reputation-history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeReputationHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeReputationHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me['reputation-history'].get({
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

export function getMeReputationHistoryFullQueryKey(
  options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/reputation-history/full', keyArgs] as const
}

export function getMeReputationHistoryFullQueryOptions(
  options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0],
) {
  return {
    queryKey: getMeReputationHistoryFullQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me['reputation-history'].full.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me)['reputation-history']['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeReputationHistoryFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['reputation-history']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeReputationHistoryFullQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me['reputation-history'].full.get({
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

export function getMeSuggestedEditsQueryKey(
  options: Parameters<(typeof client.me)['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/suggested-edits', keyArgs] as const
}

export function getMeSuggestedEditsQueryOptions(
  options: Parameters<(typeof client.me)['suggested-edits']['get']>[0],
) {
  return {
    queryKey: getMeSuggestedEditsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me['suggested-edits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me)['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeSuggestedEditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeSuggestedEditsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me['suggested-edits'].get({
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

export function getMeTagsQueryKey(options: Parameters<typeof client.me.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tags', keyArgs] as const
}

export function getMeTagsQueryOptions(options: Parameters<typeof client.me.tags.get>[0]) {
  return {
    queryKey: getMeTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeTags<
  TData = Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getMeTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.tags.get({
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

export function getMeTagsTagsTopAnswersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.me.tags>[0]>,
  options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tags/{tags}/top-answers', toValue(params), keyArgs] as const
}

export function getMeTagsTagsTopAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.me.tags>[0]>,
  options: Parameters<ReturnType<typeof client.me.tags>['top-answers']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeTagsTagsTopAnswersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me
        .tags(toValue(params))
        ['top-answers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeTagsTagsTopAnswersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMeTagsTagsTopAnswersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me
          .tags(toValue(params))
          ['top-answers'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMeTagsTagsTopQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.me.tags>[0]>,
  options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tags/{tags}/top-questions', toValue(params), keyArgs] as const
}

export function getMeTagsTagsTopQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.me.tags>[0]>,
  options: Parameters<ReturnType<typeof client.me.tags>['top-questions']['get']>[0],
) {
  return {
    queryKey: computed(() => getMeTagsTagsTopQuestionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me
        .tags(toValue(params))
        ['top-questions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tags>['top-questions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeTagsTagsTopQuestionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMeTagsTagsTopQuestionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me
          .tags(toValue(params))
          ['top-questions'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMeTimelineQueryKey(options: Parameters<typeof client.me.timeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/timeline', keyArgs] as const
}

export function getMeTimelineQueryOptions(options: Parameters<typeof client.me.timeline.get>[0]) {
  return {
    queryKey: getMeTimelineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.timeline.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.timeline.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.timeline.get>>, { error: null }>['data'],
          ReturnType<typeof getMeTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.me.timeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeTimelineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.timeline.get({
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

export function getMeTopAnswerTagsQueryKey(
  options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/top-answer-tags', keyArgs] as const
}

export function getMeTopAnswerTagsQueryOptions(
  options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0],
) {
  return {
    queryKey: getMeTopAnswerTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me['top-answer-tags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me)['top-answer-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeTopAnswerTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-answer-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeTopAnswerTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me['top-answer-tags'].get({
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

export function getMeTopQuestionTagsQueryKey(
  options: Parameters<(typeof client.me)['top-question-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/top-question-tags', keyArgs] as const
}

export function getMeTopQuestionTagsQueryOptions(
  options: Parameters<(typeof client.me)['top-question-tags']['get']>[0],
) {
  return {
    queryKey: getMeTopQuestionTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me['top-question-tags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me)['top-question-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeTopQuestionTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['top-question-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeTopQuestionTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me['top-question-tags'].get({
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

export function getMeWritePermissionsQueryKey(
  options: Parameters<(typeof client.me)['write-permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/write-permissions', keyArgs] as const
}

export function getMeWritePermissionsQueryOptions(
  options: Parameters<(typeof client.me)['write-permissions']['get']>[0],
) {
  return {
    queryKey: getMeWritePermissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me['write-permissions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.me)['write-permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeWritePermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.me)['write-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeWritePermissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me['write-permissions'].get({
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

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions(
  options?: Parameters<typeof client.notifications.get>[0],
) {
  return {
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          ReturnType<typeof getNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.get({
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

export function getNotificationsUnreadQueryKey(
  options?: Parameters<typeof client.notifications.unread.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/unread', keyArgs] as const
}

export function getNotificationsUnreadQueryOptions(
  options?: Parameters<typeof client.notifications.unread.get>[0],
) {
  return {
    queryKey: getNotificationsUnreadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.unread.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.unread.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.unread.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsUnreadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.unread.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsUnreadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.unread.get({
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

export function getPostsQueryKey(options: Parameters<typeof client.posts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts', keyArgs] as const
}

export function getPostsQueryOptions(options: Parameters<typeof client.posts.get>[0]) {
  return {
    queryKey: getPostsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.posts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePosts<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
          ReturnType<typeof getPostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.posts.get({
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

export function getPostsIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}', toValue(params), keyArgs] as const
}

export function getPostsIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['get']>[0],
) {
  return {
    queryKey: computed(() => getPostsIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .posts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePostsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostsIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .posts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostsIdsCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}/comments', toValue(params), keyArgs] as const
}

export function getPostsIdsCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostsIdsCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .posts(toValue(params))
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostsIdsCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostsIdsCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .posts(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostsIdsRevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}/revisions', toValue(params), keyArgs] as const
}

export function getPostsIdsRevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostsIdsRevisionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .posts(toValue(params))
        .revisions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['revisions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostsIdsRevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.posts>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostsIdsRevisionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .posts(toValue(params))
          .revisions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostsIdsSuggestedEditsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/{ids}/suggested-edits', toValue(params), keyArgs] as const
}

export function getPostsIdsSuggestedEditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: Parameters<ReturnType<typeof client.posts>['suggested-edits']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostsIdsSuggestedEditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .posts(toValue(params))
        ['suggested-edits'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posts>['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostsIdsSuggestedEditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostsIdsSuggestedEditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .posts(toValue(params))
          ['suggested-edits'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>) {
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
      const { data, error } = await client.posts(toValue(params)).comments.add.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.posts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPrivilegesQueryOptions(options: Parameters<typeof client.privileges.get>[0]) {
  return {
    queryKey: getPrivilegesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.privileges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePrivileges<
  TData = Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privileges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.privileges.get>>, { error: null }>['data'],
          ReturnType<typeof getPrivilegesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPrivilegesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.privileges.get({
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

export function getQuestionsQueryKey(options: Parameters<typeof client.questions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions', keyArgs] as const
}

export function getQuestionsQueryOptions(options: Parameters<typeof client.questions.get>[0]) {
  return {
    queryKey: getQuestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.questions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuestions<
  TData = Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.questions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.questions.get>>, { error: null }>['data'],
          ReturnType<typeof getQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.questions.get({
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

export function getQuestionsFeaturedQueryKey(
  options: Parameters<typeof client.questions.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/featured', keyArgs] as const
}

export function getQuestionsFeaturedQueryOptions(
  options: Parameters<typeof client.questions.featured.get>[0],
) {
  return {
    queryKey: getQuestionsFeaturedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.questions.featured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.questions.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.questions.featured.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsFeaturedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuestionsFeaturedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.questions.featured.get({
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

export function getQuestionsNoAnswersQueryKey(
  options: Parameters<(typeof client.questions)['no-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/no-answers', keyArgs] as const
}

export function getQuestionsNoAnswersQueryOptions(
  options: Parameters<(typeof client.questions)['no-answers']['get']>[0],
) {
  return {
    queryKey: getQuestionsNoAnswersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.questions['no-answers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.questions)['no-answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsNoAnswersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.questions)['no-answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuestionsNoAnswersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.questions['no-answers'].get({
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

export function getQuestionsUnansweredQueryKey(
  options: Parameters<typeof client.questions.unanswered.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/unanswered', keyArgs] as const
}

export function getQuestionsUnansweredQueryOptions(
  options: Parameters<typeof client.questions.unanswered.get>[0],
) {
  return {
    queryKey: getQuestionsUnansweredQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.questions.unanswered.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.questions.unanswered.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.questions.unanswered.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsUnansweredQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.questions.unanswered.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuestionsUnansweredQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.questions.unanswered.get({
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

export function getQuestionsIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}', toValue(params), keyArgs] as const
}

export function getQuestionsIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuestionsIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .questions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQuestionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuestionsIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .questions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuestionsIdsAnswersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/answers', toValue(params), keyArgs] as const
}

export function getQuestionsIdsAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['answers']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuestionsIdsAnswersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .questions(toValue(params))
        .answers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsIdsAnswersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuestionsIdsAnswersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .questions(toValue(params))
          .answers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuestionsIdsCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/comments', toValue(params), keyArgs] as const
}

export function getQuestionsIdsCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuestionsIdsCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .questions(toValue(params))
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsIdsCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuestionsIdsCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .questions(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuestionsIdsLinkedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/linked', toValue(params), keyArgs] as const
}

export function getQuestionsIdsLinkedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuestionsIdsLinkedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .questions(toValue(params))
        .linked.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['linked']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsIdsLinkedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.questions>['linked']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQuestionsIdsLinkedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .questions(toValue(params))
          .linked.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuestionsIdsRelatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/related', toValue(params), keyArgs] as const
}

export function getQuestionsIdsRelatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['related']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuestionsIdsRelatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .questions(toValue(params))
        .related.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['related']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsIdsRelatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuestionsIdsRelatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .questions(toValue(params))
          .related.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuestionsIdsTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['questions', '/questions/{ids}/timeline', toValue(params), keyArgs] as const
}

export function getQuestionsIdsTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: Parameters<ReturnType<typeof client.questions>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getQuestionsIdsTimelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .questions(toValue(params))
        .timeline.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.questions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.questions>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuestionsIdsTimelineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuestionsIdsTimelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .questions(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRevisionsIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.revisions>[0]>,
  options: Parameters<ReturnType<typeof client.revisions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['revisions', '/revisions/{ids}', toValue(params), keyArgs] as const
}

export function getRevisionsIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.revisions>[0]>,
  options: Parameters<ReturnType<typeof client.revisions>['get']>[0],
) {
  return {
    queryKey: computed(() => getRevisionsIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .revisions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRevisionsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.revisions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRevisionsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.revisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRevisionsIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .revisions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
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

export function getSearchAdvancedQueryKey(
  options: Parameters<typeof client.search.advanced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/advanced', keyArgs] as const
}

export function getSearchAdvancedQueryOptions(
  options: Parameters<typeof client.search.advanced.get>[0],
) {
  return {
    queryKey: getSearchAdvancedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.advanced.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.advanced.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.advanced.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchAdvancedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchAdvancedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.advanced.get({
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

export function getSimilarQueryKey(options: Parameters<typeof client.similar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['similar', '/similar', keyArgs] as const
}

export function getSimilarQueryOptions(options: Parameters<typeof client.similar.get>[0]) {
  return {
    queryKey: getSimilarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.similar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimilar<
  TData = Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.similar.get>>, { error: null }>['data'],
          ReturnType<typeof getSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimilarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.similar.get({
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

export function getSitesQueryKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function getSitesQueryOptions(options?: Parameters<typeof client.sites.get>[0]) {
  return {
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSitesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sites.get({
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

export function getSuggestedEditsQueryKey(
  options: Parameters<(typeof client)['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggested-edits', '/suggested-edits', keyArgs] as const
}

export function getSuggestedEditsQueryOptions(
  options: Parameters<(typeof client)['suggested-edits']['get']>[0],
) {
  return {
    queryKey: getSuggestedEditsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['suggested-edits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestedEditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['suggested-edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuggestedEditsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['suggested-edits'].get({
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

export function getSuggestedEditsIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['suggested-edits']>[0]>,
  options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggested-edits', '/suggested-edits/{ids}', toValue(params), keyArgs] as const
}

export function getSuggestedEditsIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['suggested-edits']>[0]>,
  options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuggestedEditsIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['suggested-edits'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['suggested-edits']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['suggested-edits']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestedEditsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['suggested-edits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSuggestedEditsIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['suggested-edits'](toValue(params)).get({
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

export function getTagsQueryKey(options: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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

export function getTagsModeratorOnlyQueryKey(
  options: Parameters<(typeof client.tags)['moderator-only']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/moderator-only', keyArgs] as const
}

export function getTagsModeratorOnlyQueryOptions(
  options: Parameters<(typeof client.tags)['moderator-only']['get']>[0],
) {
  return {
    queryKey: getTagsModeratorOnlyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags['moderator-only'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tags)['moderator-only']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsModeratorOnlyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.tags)['moderator-only']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsModeratorOnlyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags['moderator-only'].get({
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

export function getTagsRequiredQueryKey(options: Parameters<typeof client.tags.required.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/required', keyArgs] as const
}

export function getTagsRequiredQueryOptions(
  options: Parameters<typeof client.tags.required.get>[0],
) {
  return {
    queryKey: getTagsRequiredQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.required.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTagsRequired<
  TData = Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.required.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.required.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsRequiredQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.required.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsRequiredQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.required.get({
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

export function getTagsSynonymsQueryKey(options: Parameters<typeof client.tags.synonyms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/synonyms', keyArgs] as const
}

export function getTagsSynonymsQueryOptions(
  options: Parameters<typeof client.tags.synonyms.get>[0],
) {
  return {
    queryKey: getTagsSynonymsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.synonyms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTagsSynonyms<
  TData = Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.synonyms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.synonyms.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsSynonymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tags.synonyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsSynonymsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.synonyms.get({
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

export function getTagsTagsFaqQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/faq', toValue(params), keyArgs] as const
}

export function getTagsTagsFaqQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagsFaqQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .faq.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['faq']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagsFaqQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['faq']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagsFaqQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .faq.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagsInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/info', toValue(params), keyArgs] as const
}

export function getTagsTagsInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagsInfoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagsInfoQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .info.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagsRelatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/related', toValue(params), keyArgs] as const
}

export function getTagsTagsRelatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagsRelatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .related.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['related']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagsRelatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagsRelatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .related.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagsSynonymsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/synonyms', toValue(params), keyArgs] as const
}

export function getTagsTagsSynonymsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagsSynonymsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .synonyms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['synonyms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagsSynonymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['synonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagsSynonymsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .synonyms.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagsWikisQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tags}/wikis', toValue(params), keyArgs] as const
}

export function getTagsTagsWikisQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagsWikisQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .wikis.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['wikis']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagsWikisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tags>['wikis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagsWikisQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .wikis.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagTopAnswerersPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['top-answerers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tags',
    '/tags/{tag}/top-answerers/{period}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTagsTagTopAnswerersPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['top-answerers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagTopAnswerersPeriodQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        ['top-answerers'](toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['top-answerers']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-answerers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagTopAnswerersPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTagsTagTopAnswerersPeriodQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          ['top-answerers'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagTopAskersPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['top-askers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tags',
    '/tags/{tag}/top-askers/{period}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTagsTagTopAskersPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['top-askers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagTopAskersPeriodQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        ['top-askers'](toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['top-askers']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['top-askers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagTopAskersPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTagsTagTopAskersPeriodQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          ['top-askers'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getUsersModeratorsQueryKey(
  options: Parameters<typeof client.users.moderators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/moderators', keyArgs] as const
}

export function getUsersModeratorsQueryOptions(
  options: Parameters<typeof client.users.moderators.get>[0],
) {
  return {
    queryKey: getUsersModeratorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.moderators.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersModerators<
  TData = Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.moderators.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.moderators.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersModeratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersModeratorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.moderators.get({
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

export function getUsersModeratorsElectedQueryKey(
  options: Parameters<typeof client.users.moderators.elected.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/moderators/elected', keyArgs] as const
}

export function getUsersModeratorsElectedQueryOptions(
  options: Parameters<typeof client.users.moderators.elected.get>[0],
) {
  return {
    queryKey: getUsersModeratorsElectedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.moderators.elected.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.moderators.elected.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersModeratorsElectedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.moderators.elected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersModeratorsElectedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.moderators.elected.get({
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

export function getUsersIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}', toValue(params), keyArgs] as const
}

export function getUsersIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsAnswersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/answers', toValue(params), keyArgs] as const
}

export function getUsersIdsAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsAnswersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .answers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsAnswersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['answers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsAnswersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .answers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsAssociatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/associated', toValue(params), keyArgs] as const
}

export function getUsersIdsAssociatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsAssociatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .associated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['associated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsAssociatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['associated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsAssociatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .associated.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsBadgesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/badges', toValue(params), keyArgs] as const
}

export function getUsersIdsBadgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsBadgesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .badges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsBadgesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsBadgesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .badges.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/comments', toValue(params), keyArgs] as const
}

export function getUsersIdsCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .comments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsCommentsToidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['comments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{ids}/comments/{toid}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUsersIdsCommentsToidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['comments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsCommentsToidQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .comments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['comments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsCommentsToidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsCommentsToidQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .comments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsFavoritesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/favorites', toValue(params), keyArgs] as const
}

export function getUsersIdsFavoritesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsFavoritesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .favorites.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsFavoritesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsFavoritesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .favorites.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsMentionedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/mentioned', toValue(params), keyArgs] as const
}

export function getUsersIdsMentionedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsMentionedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .mentioned.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mentioned']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsMentionedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['mentioned']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsMentionedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .mentioned.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsMergesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/merges', toValue(params), keyArgs] as const
}

export function getUsersIdsMergesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsMergesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .merges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['merges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsMergesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['merges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsMergesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .merges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions', toValue(params), keyArgs] as const
}

export function getUsersIdsQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsQuestionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .questions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['questions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsQuestionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .questions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsFeaturedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/featured', toValue(params), keyArgs] as const
}

export function getUsersIdsQuestionsFeaturedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['featured']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsQuestionsFeaturedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .questions.featured.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['featured']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsQuestionsFeaturedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsQuestionsFeaturedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .questions.featured.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsNoAnswersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/no-answers', toValue(params), keyArgs] as const
}

export function getUsersIdsQuestionsNoAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['no-answers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsQuestionsNoAnswersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .questions['no-answers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['no-answers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsQuestionsNoAnswersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsQuestionsNoAnswersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .questions['no-answers'].get({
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

export function getUsersIdsQuestionsUnacceptedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/unaccepted', toValue(params), keyArgs] as const
}

export function getUsersIdsQuestionsUnacceptedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['unaccepted']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsQuestionsUnacceptedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .questions.unaccepted.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unaccepted']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsQuestionsUnacceptedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsQuestionsUnacceptedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .questions.unaccepted.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsQuestionsUnansweredQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/questions/unanswered', toValue(params), keyArgs] as const
}

export function getUsersIdsQuestionsUnansweredQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['questions']['unanswered']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsQuestionsUnansweredQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .questions.unanswered.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['questions']['unanswered']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsQuestionsUnansweredQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsQuestionsUnansweredQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .questions.unanswered.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsReputationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/reputation', toValue(params), keyArgs] as const
}

export function getUsersIdsReputationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsReputationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .reputation.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reputation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsReputationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['reputation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsReputationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .reputation.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsReputationHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/reputation-history', toValue(params), keyArgs] as const
}

export function getUsersIdsReputationHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsReputationHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['reputation-history'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['reputation-history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsReputationHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsReputationHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['reputation-history'].get({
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

export function getUsersIdsSuggestedEditsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/suggested-edits', toValue(params), keyArgs] as const
}

export function getUsersIdsSuggestedEditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['suggested-edits']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsSuggestedEditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['suggested-edits'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['suggested-edits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsSuggestedEditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdsSuggestedEditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['suggested-edits'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/tags', toValue(params), keyArgs] as const
}

export function getUsersIdsTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdsTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{ids}/timeline', toValue(params), keyArgs] as const
}

export function getUsersIdsTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdsTimelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .timeline.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdsTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdsTimelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdInboxQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/inbox', toValue(params), keyArgs] as const
}

export function getUsersIdInboxQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdInboxQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .inbox.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdInboxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdInboxQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .inbox.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdInboxUnreadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/inbox/unread', toValue(params), keyArgs] as const
}

export function getUsersIdInboxUnreadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdInboxUnreadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .inbox.unread.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['inbox']['unread']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdInboxUnreadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['inbox']['unread']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdInboxUnreadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .inbox.unread.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdNotificationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/notifications', toValue(params), keyArgs] as const
}

export function getUsersIdNotificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdNotificationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .notifications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdNotificationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdNotificationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .notifications.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdNotificationsUnreadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/notifications/unread', toValue(params), keyArgs] as const
}

export function getUsersIdNotificationsUnreadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['notifications']['unread']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdNotificationsUnreadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .notifications.unread.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['unread']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdNotificationsUnreadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdNotificationsUnreadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .notifications.unread.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdPrivilegesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/privileges', toValue(params), keyArgs] as const
}

export function getUsersIdPrivilegesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdPrivilegesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .privileges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['privileges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdPrivilegesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['privileges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdPrivilegesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .privileges.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdReputationHistoryFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/reputation-history/full', toValue(params), keyArgs] as const
}

export function getUsersIdReputationHistoryFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['reputation-history']['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdReputationHistoryFullQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['reputation-history'].full.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.users>['reputation-history']['full']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdReputationHistoryFullQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdReputationHistoryFullQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['reputation-history'].full.get({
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

export function getUsersIdTagsTagsTopAnswersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tags']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id}/tags/{tags}/top-answers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUsersIdTagsTagsTopAnswersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tags']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdTagsTagsTopAnswersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .tags(toValue(params2))
        ['top-answers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tags']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['tags']>['top-answers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdTagsTagsTopAnswersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUsersIdTagsTagsTopAnswersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .tags(toValue(params2))
          ['top-answers'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdTagsTagsTopQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tags']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id}/tags/{tags}/top-questions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUsersIdTagsTagsTopQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tags']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersIdTagsTagsTopQuestionsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .tags(toValue(params2))
        ['top-questions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tags']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['tags']>['top-questions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdTagsTagsTopQuestionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUsersIdTagsTagsTopQuestionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .tags(toValue(params2))
          ['top-questions'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdTopAnswerTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/top-answer-tags', toValue(params), keyArgs] as const
}

export function getUsersIdTopAnswerTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['top-answer-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdTopAnswerTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['top-answer-tags'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['top-answer-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdTopAnswerTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdTopAnswerTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['top-answer-tags'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdTopQuestionTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/top-question-tags', toValue(params), keyArgs] as const
}

export function getUsersIdTopQuestionTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['top-question-tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdTopQuestionTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['top-question-tags'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['top-question-tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdTopQuestionTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdTopQuestionTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['top-question-tags'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdWritePermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/write-permissions', toValue(params), keyArgs] as const
}

export function getUsersIdWritePermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['write-permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdWritePermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['write-permissions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['write-permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdWritePermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdWritePermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['write-permissions'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
