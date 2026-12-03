import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getActivitiesKey() {
  return ['activities'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getActivitiesQueryKey(options: Parameters<typeof client.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities', keyArgs] as const
}

export function getActivitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(options: Parameters<typeof client.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesQueryKey>
  >({
    queryKey: getActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActivities<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getActivitiesActivityIdQueryKey(params: Parameters<typeof client.activities>[0]) {
  return ['activities', '/activities/{activityId}', params] as const
}

export function getActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.activities>[0],
  options?: Parameters<ReturnType<typeof client.activities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesActivityIdQueryKey>
  >({
    queryKey: getActivitiesActivityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .activities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.activities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActivitiesActivityIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activities>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActivitiesActivityIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getActivitiesActivityIdCommentsQueryKey(
  params: Parameters<typeof client.activities>[0],
  options?: Parameters<ReturnType<typeof client.activities>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities/{activityId}/comments', params, keyArgs] as const
}

export function getActivitiesActivityIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activities>[0],
  options?: Parameters<ReturnType<typeof client.activities>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesActivityIdCommentsQueryKey>
  >({
    queryKey: getActivitiesActivityIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .activities(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActivitiesActivityIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.activities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActivitiesActivityIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activities>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActivitiesActivityIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getActivitiesActivityIdPeopleCollectionQueryKey(
  params: Parameters<typeof client.activities>[0],
  params2: Parameters<ReturnType<typeof client.activities>['people']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.activities>['people']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'activities',
    '/activities/{activityId}/people/{collection}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getActivitiesActivityIdPeopleCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activities>[0],
  params2: Parameters<ReturnType<typeof client.activities>['people']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.activities>['people']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesActivityIdPeopleCollectionQueryKey>
  >({
    queryKey: getActivitiesActivityIdPeopleCollectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .activities(params)
        .people(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActivitiesActivityIdPeopleCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.activities>[0],
  params2: () => Parameters<ReturnType<typeof client.activities>['people']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActivitiesActivityIdPeopleCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.activities>['people']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActivitiesActivityIdPeopleCollectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCommentsCommentIdQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{commentId}', params] as const
}

export function getCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsCommentIdQueryKey>
  >({
    queryKey: getCommentsCommentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsCommentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsCommentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleQueryKey(options: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(options: Parameters<typeof client.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleQueryKey>
  >({
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPeopleUserIdQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{userId}', params] as const
}

export function getPeopleUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleUserIdQueryKey>
  >({
    queryKey: getPeopleUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPeopleUserIdActivitiesCollectionQueryKey(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['activities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people/{userId}/activities/{collection}', params, params2, keyArgs] as const
}

export function getPeopleUserIdActivitiesCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['activities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleUserIdActivitiesCollectionQueryKey>
  >({
    queryKey: getPeopleUserIdActivitiesCollectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleUserIdActivitiesCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  params2: () => Parameters<ReturnType<typeof client.people>['activities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleUserIdActivitiesCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.people>['activities']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeopleUserIdActivitiesCollectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPeopleUserIdPeopleCollectionQueryKey(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['people']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['people']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people/{userId}/people/{collection}', params, params2, keyArgs] as const
}

export function getPeopleUserIdPeopleCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['people']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['people']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleUserIdPeopleCollectionQueryKey>
  >({
    queryKey: getPeopleUserIdPeopleCollectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .people(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleUserIdPeopleCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  params2: () => Parameters<ReturnType<typeof client.people>['people']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleUserIdPeopleCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.people>['people']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeopleUserIdPeopleCollectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
