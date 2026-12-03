import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getActivitiesQueryOptions(options: Parameters<typeof client.activities.get>[0]) {
  return {
    queryKey: getActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActivities<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
          ReturnType<typeof getActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.activities.get({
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

export function getActivitiesActivityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
) {
  return ['activities', '/activities/{activityId}', toValue(params)] as const
}

export function getActivitiesActivityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.activities>['get']>[0],
) {
  return {
    queryKey: computed(() => getActivitiesActivityIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .activities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActivitiesActivityIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getActivitiesActivityIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .activities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActivitiesActivityIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.activities>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities/{activityId}/comments', toValue(params), keyArgs] as const
}

export function getActivitiesActivityIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.activities>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getActivitiesActivityIdCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .activities(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useActivitiesActivityIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActivitiesActivityIdCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activities>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getActivitiesActivityIdCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .activities(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getActivitiesActivityIdPeopleCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.activities>['people']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.activities>['people']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'activities',
    '/activities/{activityId}/people/{collection}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getActivitiesActivityIdPeopleCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.activities>['people']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.activities>['people']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getActivitiesActivityIdPeopleCollectionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .activities(toValue(params))
        .people(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useActivitiesActivityIdPeopleCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.activities>['people']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.activities>['people']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActivitiesActivityIdPeopleCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.activities>['people']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getActivitiesActivityIdPeopleCollectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .activities(toValue(params))
          .people(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommentsCommentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{commentId}', toValue(params)] as const
}

export function getCommentsCommentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsCommentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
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
          ReturnType<typeof getCommentsCommentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsCommentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleQueryKey(options: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions(options: Parameters<typeof client.people.get>[0]) {
  return {
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          ReturnType<typeof getPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.people.get({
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

export function getPeopleUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{userId}', toValue(params)] as const
}

export function getPeopleUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleUserIdActivitiesCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['activities']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['activities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'people',
    '/people/{userId}/activities/{collection}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPeopleUserIdActivitiesCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['activities']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['activities']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleUserIdActivitiesCollectionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .activities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleUserIdActivitiesCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['activities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['activities']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleUserIdActivitiesCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.people>['activities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPeopleUserIdActivitiesCollectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .activities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleUserIdPeopleCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['people']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['people']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'people',
    '/people/{userId}/people/{collection}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPeopleUserIdPeopleCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['people']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.people>['people']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleUserIdPeopleCollectionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .people(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleUserIdPeopleCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['people']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.people>['people']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleUserIdPeopleCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.people>['people']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPeopleUserIdPeopleCollectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .people(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
