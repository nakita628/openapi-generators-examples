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

export function getAntichessKey() {
  return ['antichess'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getAtomicKey() {
  return ['atomic'] as const
}

export function getBookmarkKey() {
  return ['bookmark'] as const
}

export function getBroadcastKey() {
  return ['broadcast'] as const
}

export function getGameKey() {
  return ['game'] as const
}

export function getInboxKey() {
  return ['inbox'] as const
}

export function getLichessKey() {
  return ['lichess'] as const
}

export function getMastersKey() {
  return ['masters'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPlayerKey() {
  return ['player'] as const
}

export function getStandardKey() {
  return ['standard'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getApiUsersStatusQueryKey(
  options: Parameters<typeof client.api.users.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/status', keyArgs] as const
}

export function getApiUsersStatusQueryOptions(
  options: Parameters<typeof client.api.users.status.get>[0],
) {
  return {
    queryKey: getApiUsersStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsersStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsersStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.users.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users.status.get({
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

export function getApiPlayerQueryKey() {
  return ['api', '/api/player'] as const
}

export function getApiPlayerQueryOptions(options?: Parameters<typeof client.api.player.get>[0]) {
  return {
    queryKey: getApiPlayerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.player.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPlayer<
  TData = Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.player.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPlayerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.player.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPlayerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.player.get({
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

export function getApiPlayerTopNbPerfTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.player.top>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.player.top>>[0]>,
) {
  return ['api', '/api/player/top/{nb}/{perfType}', toValue(params), toValue(params2)] as const
}

export function getApiPlayerTopNbPerfTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.player.top>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.player.top>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.player.top>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPlayerTopNbPerfTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.player
        .top(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPlayerTopNbPerfType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.player.top>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.player.top>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPlayerTopNbPerfTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.player.top>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPlayerTopNbPerfTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.player
          .top(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}', toValue(params), keyArgs] as const
}

export function getApiUserUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernameRatingHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
) {
  return ['api', '/api/user/{username}/rating-history', toValue(params)] as const
}

export function getApiUserUsernameRatingHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['rating-history']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameRatingHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        ['rating-history'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernameRatingHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameRatingHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['rating-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameRatingHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          ['rating-history'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernamePerfPerfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.user>['perf']>[0]>,
) {
  return ['api', '/api/user/{username}/perf/{perf}', toValue(params), toValue(params2)] as const
}

export function getApiUserUsernamePerfPerfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.user>['perf']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernamePerfPerfQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        .perf(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernamePerfPerf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.user>['perf']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernamePerfPerfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernamePerfPerfQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          .perf(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernameActivityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
) {
  return ['api', '/api/user/{username}/activity', toValue(params)] as const
}

export function getApiUserUsernameActivityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['activity']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameActivityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernameActivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameActivityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          .activity.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPuzzleDailyQueryKey() {
  return ['api', '/api/puzzle/daily'] as const
}

export function getApiPuzzleDailyQueryOptions(
  options?: Parameters<typeof client.api.puzzle.daily.get>[0],
) {
  return {
    queryKey: getApiPuzzleDailyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.puzzle.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleDaily<
  TData = Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPuzzleDailyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.puzzle.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPuzzleDailyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.puzzle.daily.get({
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

export function getApiPuzzleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle>[0]>,
) {
  return ['api', '/api/puzzle/{id}', toValue(params)] as const
}

export function getApiPuzzleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle>[0]>,
  options?: Parameters<ReturnType<typeof client.api.puzzle>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPuzzleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .puzzle(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPuzzleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.puzzle>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPuzzleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .puzzle(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPuzzleNextQueryKey(
  options?: Parameters<typeof client.api.puzzle.next.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/puzzle/next', keyArgs] as const
}

export function getApiPuzzleNextQueryOptions(
  options?: Parameters<typeof client.api.puzzle.next.get>[0],
) {
  return {
    queryKey: getApiPuzzleNextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.puzzle.next.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleNext<
  TData = Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.next.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPuzzleNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.puzzle.next.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPuzzleNextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.puzzle.next.get({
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

export function getApiPuzzleBatchAngleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/puzzle/batch/{angle}', toValue(params), keyArgs] as const
}

export function getApiPuzzleBatchAngleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPuzzleBatchAngleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.puzzle
        .batch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleBatchAngle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.batch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPuzzleBatchAngleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPuzzleBatchAngleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.puzzle
          .batch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPuzzleBatchAngleMutationKey() {
  return ['api', '/api/puzzle/batch/{angle}', 'POST'] as const
}

export function getPostApiPuzzleBatchAngleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.batch>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.puzzle.batch>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPuzzleBatchAngleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.puzzle.batch(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPuzzleBatchAngle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.batch>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.puzzle.batch>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['post']>[1]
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
  const mutationDefaults = getPostApiPuzzleBatchAngleMutationOptions<TError, TOnMutateResult>(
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

export function getApiPuzzleActivityQueryKey(
  options?: Parameters<typeof client.api.puzzle.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/puzzle/activity', keyArgs] as const
}

export function getApiPuzzleActivityQueryOptions(
  options?: Parameters<typeof client.api.puzzle.activity.get>[0],
) {
  return {
    queryKey: getApiPuzzleActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.puzzle.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.puzzle.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.puzzle.activity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.puzzle.activity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPuzzleActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.puzzle.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPuzzleActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.puzzle.activity.get({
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

export function getApiPuzzleReplayDaysThemeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.replay>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.puzzle.replay>>[0]>,
) {
  return ['api', '/api/puzzle/replay/{days}/{theme}', toValue(params), toValue(params2)] as const
}

export function getApiPuzzleReplayDaysThemeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.replay>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.puzzle.replay>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPuzzleReplayDaysThemeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.puzzle
        .replay(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleReplayDaysTheme<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.replay>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.puzzle.replay>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPuzzleReplayDaysThemeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPuzzleReplayDaysThemeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.puzzle
          .replay(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPuzzleDashboardDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.dashboard>[0]>,
) {
  return ['api', '/api/puzzle/dashboard/{days}', toValue(params)] as const
}

export function getApiPuzzleDashboardDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.dashboard>[0]>,
  options?: Parameters<ReturnType<typeof client.api.puzzle.dashboard>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPuzzleDashboardDaysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.puzzle
        .dashboard(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPuzzleDashboardDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.puzzle.dashboard>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPuzzleDashboardDaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.puzzle.dashboard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPuzzleDashboardDaysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.puzzle
          .dashboard(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStormDashboardUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.storm.dashboard>[0]>,
  options?: Parameters<ReturnType<typeof client.api.storm.dashboard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/storm/dashboard/{username}', toValue(params), keyArgs] as const
}

export function getApiStormDashboardUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.storm.dashboard>[0]>,
  options?: Parameters<ReturnType<typeof client.api.storm.dashboard>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiStormDashboardUsernameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storm
        .dashboard(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStormDashboardUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.storm.dashboard>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStormDashboardUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.storm.dashboard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiStormDashboardUsernameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storm
          .dashboard(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiRacerMutationKey() {
  return ['api', '/api/racer', 'POST'] as const
}

export function getPostApiRacerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.racer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.racer.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.racer.post>[0]
      options?: Parameters<typeof client.api.racer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRacerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.racer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRacer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.racer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.racer.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.racer.post>[0]
            options?: Parameters<typeof client.api.racer.post>[1]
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
  const mutationDefaults = getPostApiRacerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRacerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.racer>[0]>,
) {
  return ['api', '/api/racer/{id}', toValue(params)] as const
}

export function getApiRacerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.racer>[0]>,
  options?: Parameters<ReturnType<typeof client.api.racer>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRacerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .racer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRacerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.racer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRacerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.racer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRacerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .racer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiUsersMutationKey() {
  return ['api', '/api/users', 'POST'] as const
}

export function getPostApiUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.users.post>[0]
      options?: Parameters<typeof client.api.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.users.post>[0]
            options?: Parameters<typeof client.api.users.post>[1]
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
  const mutationDefaults = getPostApiUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAccountQueryKey() {
  return ['api', '/api/account'] as const
}

export function getApiAccountQueryOptions(options?: Parameters<typeof client.api.account.get>[0]) {
  return {
    queryKey: getApiAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAccount<
  TData = Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.account.get({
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

export function getApiAccountEmailQueryKey() {
  return ['api', '/api/account/email'] as const
}

export function getApiAccountEmailQueryOptions(
  options?: Parameters<typeof client.api.account.email.get>[0],
) {
  return {
    queryKey: getApiAccountEmailQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.account.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAccountEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account.email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.account.email.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountEmailQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.account.email.get({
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

export function getApiAccountPreferencesQueryKey() {
  return ['api', '/api/account/preferences'] as const
}

export function getApiAccountPreferencesQueryOptions(
  options?: Parameters<typeof client.api.account.preferences.get>[0],
) {
  return {
    queryKey: getApiAccountPreferencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.account.preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAccountPreferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.preferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account.preferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.account.preferences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.preferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountPreferencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.account.preferences.get({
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

export function getApiAccountKidQueryKey() {
  return ['api', '/api/account/kid'] as const
}

export function getApiAccountKidQueryOptions(
  options?: Parameters<typeof client.api.account.kid.get>[0],
) {
  return {
    queryKey: getApiAccountKidQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.account.kid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAccountKid<
  TData = Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.kid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAccountKidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.kid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountKidQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.account.kid.get({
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

export function getPostApiAccountKidMutationKey() {
  return ['api', '/api/account/kid', 'POST'] as const
}

export function getPostApiAccountKidMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.kid.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.account.kid.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.account.kid.post>[0]
      options: Parameters<typeof client.api.account.kid.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAccountKidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.account.kid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAccountKid<
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.kid.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.account.kid.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.account.kid.post>[0]
            options: Parameters<typeof client.api.account.kid.post>[1]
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
  const mutationDefaults = getPostApiAccountKidMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGameExportGameIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.game.export>[0]>,
  options?: Parameters<ReturnType<typeof client.game.export>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['game', '/game/export/{gameId}', toValue(params), keyArgs] as const
}

export function getGameExportGameIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.game.export>[0]>,
  options?: Parameters<ReturnType<typeof client.game.export>['get']>[0],
) {
  return {
    queryKey: computed(() => getGameExportGameIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.game
        .export(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGameExportGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.game.export>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGameExportGameIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.game.export>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGameExportGameIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.game
          .export(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiGameGameIdChatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.game>[0]>,
) {
  return ['api', '/api/game/{gameId}/chat', toValue(params)] as const
}

export function getApiGameGameIdChatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.game>[0]>,
  options?: Parameters<ReturnType<typeof client.api.game>['chat']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGameGameIdChatQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .game(toValue(params))
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGameGameIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.game>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGameGameIdChatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.game>['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGameGameIdChatQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .game(toValue(params))
          .chat.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernameCurrentGameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['current-game']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}/current-game', toValue(params), keyArgs] as const
}

export function getApiUserUsernameCurrentGameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['current-game']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameCurrentGameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        ['current-game'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernameCurrentGame<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameCurrentGameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['current-game']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameCurrentGameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          ['current-game'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiGamesUserUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.games.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.games.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/games/user/{username}', toValue(params), keyArgs] as const
}

export function getApiGamesUserUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.games.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.games.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGamesUserUsernameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.games
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGamesUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.games.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGamesUserUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.games.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGamesUserUsernameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.games
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiGamesExportIdsMutationKey() {
  return ['api', '/api/games/export/_ids', 'POST'] as const
}

export function getPostApiGamesExportIdsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.games.export._ids.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.games.export._ids.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.games.export._ids.post>[0]
      options?: Parameters<typeof client.api.games.export._ids.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGamesExportIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.games.export._ids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGamesExportIds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.games.export._ids.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.games.export._ids.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.games.export._ids.post>[0]
            options?: Parameters<typeof client.api.games.export._ids.post>[1]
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
  const mutationDefaults = getPostApiGamesExportIdsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiStreamGamesByUsersMutationKey() {
  return ['api', '/api/stream/games-by-users', 'POST'] as const
}

export function getPostApiStreamGamesByUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.stream)['games-by-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.stream)['games-by-users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.stream)['games-by-users']['post']>[0]
      options?: Parameters<(typeof client.api.stream)['games-by-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStreamGamesByUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.stream['games-by-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStreamGamesByUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.stream)['games-by-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.stream)['games-by-users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.stream)['games-by-users']['post']>[0]
            options?: Parameters<(typeof client.api.stream)['games-by-users']['post']>[1]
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
  const mutationDefaults = getPostApiStreamGamesByUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiStreamGamesStreamIdMutationKey() {
  return ['api', '/api/stream/games/{streamId}', 'POST'] as const
}

export function getPostApiStreamGamesStreamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.stream.games>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.stream.games>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.stream.games>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStreamGamesStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.stream.games(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStreamGamesStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.stream.games>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.stream.games>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.stream.games>['post']>[1]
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
  const mutationDefaults = getPostApiStreamGamesStreamIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiStreamGamesStreamIdAddMutationKey() {
  return ['api', '/api/stream/games/{streamId}/add', 'POST'] as const
}

export function getPostApiStreamGamesStreamIdAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.stream.games>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.stream.games>['add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.stream.games>['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStreamGamesStreamIdAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.stream.games(toValue(params)).add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStreamGamesStreamIdAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.stream.games>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['add']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.stream.games>['add']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.stream.games>['add']['post']>[1]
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
  const mutationDefaults = getPostApiStreamGamesStreamIdAddMutationOptions<TError, TOnMutateResult>(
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

export function getApiAccountPlayingQueryKey(
  options?: Parameters<typeof client.api.account.playing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/account/playing', keyArgs] as const
}

export function getApiAccountPlayingQueryOptions(
  options?: Parameters<typeof client.api.account.playing.get>[0],
) {
  return {
    queryKey: getApiAccountPlayingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.account.playing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAccountPlaying<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.playing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.playing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account.playing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.account.playing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAccountPlayingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.playing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAccountPlayingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.account.playing.get({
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

export function getApiStreamGameIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.stream.game>[0]>,
) {
  return ['api', '/api/stream/game/{id}', toValue(params)] as const
}

export function getApiStreamGameIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.stream.game>[0]>,
  options?: Parameters<ReturnType<typeof client.api.stream.game>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiStreamGameIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.stream
        .game(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStreamGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.stream.game>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStreamGameIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.stream.game>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiStreamGameIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.stream
          .game(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiImportMutationKey() {
  return ['api', '/api/import', 'POST'] as const
}

export function getPostApiImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.import.post>[0]
      options?: Parameters<typeof client.api.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.import.post>[0]
            options?: Parameters<typeof client.api.import.post>[1]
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
  const mutationDefaults = getPostApiImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGamesExportImportsQueryKey() {
  return ['api', '/api/games/export/imports'] as const
}

export function getApiGamesExportImportsQueryOptions(
  options?: Parameters<typeof client.api.games.export.imports.get>[0],
) {
  return {
    queryKey: getApiGamesExportImportsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.games.export.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGamesExportImports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.games.export.imports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGamesExportImportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.games.export.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGamesExportImportsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.games.export.imports.get({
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

export function getApiGamesExportBookmarksQueryKey(
  options?: Parameters<typeof client.api.games.export.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/games/export/bookmarks', keyArgs] as const
}

export function getApiGamesExportBookmarksQueryOptions(
  options?: Parameters<typeof client.api.games.export.bookmarks.get>[0],
) {
  return {
    queryKey: getApiGamesExportBookmarksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.games.export.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGamesExportBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGamesExportBookmarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.games.export.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGamesExportBookmarksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.games.export.bookmarks.get({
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

export function getPostBookmarkGameIdMutationKey() {
  return ['bookmark', '/bookmark/{gameId}', 'POST'] as const
}

export function getPostBookmarkGameIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmark>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookmark>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookmark>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bookmark>['post']>[0]
      options?: Parameters<ReturnType<typeof client.bookmark>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookmarkGameIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookmark(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookmarkGameId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmark>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookmark>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookmark>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bookmark>['post']>[0]
            options?: Parameters<ReturnType<typeof client.bookmark>['post']>[1]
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
  const mutationDefaults = getPostBookmarkGameIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVersionQueryKey() {
  return ['api', '/api/version'] as const
}

export function getApiVersionQueryOptions(options?: Parameters<typeof client.api.version.get>[0]) {
  return {
    queryKey: getApiVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVersion<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
          ReturnType<typeof getApiVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.version.get({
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

export function getApiTvChannelsQueryKey() {
  return ['api', '/api/tv/channels'] as const
}

export function getApiTvChannelsQueryOptions(
  options?: Parameters<typeof client.api.tv.channels.get>[0],
) {
  return {
    queryKey: getApiTvChannelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tv.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTvChannels<
  TData = Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tv.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTvChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tv.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTvChannelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tv.channels.get({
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

export function getApiTvFeedQueryKey() {
  return ['api', '/api/tv/feed'] as const
}

export function getApiTvFeedQueryOptions(options?: Parameters<typeof client.api.tv.feed.get>[0]) {
  return {
    queryKey: getApiTvFeedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tv.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTvFeed<
  TData = Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tv.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTvFeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tv.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTvFeedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tv.feed.get({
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

export function getApiTvChannelFeedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tv>[0]>,
) {
  return ['api', '/api/tv/{channel}/feed', toValue(params)] as const
}

export function getApiTvChannelFeedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tv>['feed']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTvChannelFeedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tv(toValue(params))
        .feed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTvChannelFeed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTvChannelFeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tv>['feed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTvChannelFeedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tv(toValue(params))
          .feed.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTvChannelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tv/{channel}', toValue(params), keyArgs] as const
}

export function getApiTvChannelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tv>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTvChannelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tv(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTvChannel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTvChannelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tv>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTvChannelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tv(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTournamentQueryKey() {
  return ['api', '/api/tournament'] as const
}

export function getApiTournamentQueryOptions(
  options?: Parameters<typeof client.api.tournament.get>[0],
) {
  return {
    queryKey: getApiTournamentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tournament.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTournament<
  TData = Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tournament.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTournamentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tournament.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTournamentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tournament.get({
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

export function getPostApiTournamentMutationKey() {
  return ['api', '/api/tournament', 'POST'] as const
}

export function getPostApiTournamentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tournament.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tournament.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tournament.post>[0]
      options?: Parameters<typeof client.api.tournament.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTournamentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tournament.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTournament<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tournament.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.tournament.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.tournament.post>[0]
            options?: Parameters<typeof client.api.tournament.post>[1]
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
  const mutationDefaults = getPostApiTournamentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTournamentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tournament/{id}', toValue(params), keyArgs] as const
}

export function getApiTournamentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTournamentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tournament(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTournamentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTournamentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTournamentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tournament(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiTournamentIdMutationKey() {
  return ['api', '/api/tournament/{id}', 'POST'] as const
}

export function getPostApiTournamentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tournament>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tournament>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTournamentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tournament(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTournamentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tournament>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tournament>['post']>[1]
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
  const mutationDefaults = getPostApiTournamentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTournamentIdJoinMutationKey() {
  return ['api', '/api/tournament/{id}/join', 'POST'] as const
}

export function getPostApiTournamentIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tournament>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tournament>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTournamentIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tournament(toValue(params)).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTournamentIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.tournament>['join']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tournament>['join']['post']>[1]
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
  const mutationDefaults = getPostApiTournamentIdJoinMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTournamentIdWithdrawMutationKey() {
  return ['api', '/api/tournament/{id}/withdraw', 'POST'] as const
}

export function getPostApiTournamentIdWithdrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tournament>['withdraw']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tournament>['withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTournamentIdWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .tournament(toValue(params))
        .withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTournamentIdWithdraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['withdraw']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tournament>['withdraw']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tournament>['withdraw']['post']>[1]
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
  const mutationDefaults = getPostApiTournamentIdWithdrawMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTournamentIdTerminateMutationKey() {
  return ['api', '/api/tournament/{id}/terminate', 'POST'] as const
}

export function getPostApiTournamentIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['terminate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tournament>['terminate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tournament>['terminate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTournamentIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .tournament(toValue(params))
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTournamentIdTerminate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['terminate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tournament>['terminate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.tournament>['terminate']['post']>[1]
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
  const mutationDefaults = getPostApiTournamentIdTerminateMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTournamentTeamBattleIdMutationKey() {
  return ['api', '/api/tournament/team-battle/{id}', 'POST'] as const
}

export function getPostApiTournamentTeamBattleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.tournament)['team-battle']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTournamentTeamBattleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tournament['team-battle'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTournamentTeamBattleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.tournament)['team-battle']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.tournament)['team-battle']>['post']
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
  const mutationDefaults = getPostApiTournamentTeamBattleIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTournamentIdGamesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tournament/{id}/games', toValue(params), keyArgs] as const
}

export function getApiTournamentIdGamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['games']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTournamentIdGamesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tournament(toValue(params))
        .games.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTournamentIdGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTournamentIdGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['games']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTournamentIdGamesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tournament(toValue(params))
          .games.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTournamentIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tournament/{id}/results', toValue(params), keyArgs] as const
}

export function getApiTournamentIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTournamentIdResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tournament(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTournamentIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTournamentIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTournamentIdResultsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tournament(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTournamentIdTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
) {
  return ['api', '/api/tournament/{id}/teams', toValue(params)] as const
}

export function getApiTournamentIdTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tournament>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTournamentIdTeamsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tournament(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTournamentIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tournament>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTournamentIdTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTournamentIdTeamsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tournament(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernameTournamentCreatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['created']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}/tournament/created', toValue(params), keyArgs] as const
}

export function getApiUserUsernameTournamentCreatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['created']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameTournamentCreatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        .tournament.created.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernameTournamentCreated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['created']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user>['tournament']['created']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['created']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['created']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameTournamentCreatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['tournament']['created']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameTournamentCreatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          .tournament.created.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserUsernameTournamentPlayedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['played']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}/tournament/played', toValue(params), keyArgs] as const
}

export function getApiUserUsernameTournamentPlayedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['played']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameTournamentPlayedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        .tournament.played.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernameTournamentPlayed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameTournamentPlayedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['tournament']['played']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameTournamentPlayedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          .tournament.played.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiSwissNewTeamIdMutationKey() {
  return ['api', '/api/swiss/new/{teamId}', 'POST'] as const
}

export function getPostApiSwissNewTeamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss.new>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.swiss.new>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss.new>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.swiss.new>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.swiss.new>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSwissNewTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.swiss.new(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSwissNewTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss.new>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss.new>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss.new>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.swiss.new>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.swiss.new>['post']>[1]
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
  const mutationDefaults = getPostApiSwissNewTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSwissIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
) {
  return ['api', '/api/swiss/{id}', toValue(params)] as const
}

export function getApiSwissIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: Parameters<ReturnType<typeof client.api.swiss>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSwissIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .swiss(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSwissId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSwissIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.swiss>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSwissIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .swiss(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiSwissIdEditMutationKey() {
  return ['api', '/api/swiss/{id}/edit', 'POST'] as const
}

export function getPostApiSwissIdEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.swiss>['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.swiss>['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSwissIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.swiss(toValue(params)).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSwissIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['edit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.swiss>['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.swiss>['edit']['post']>[1]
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
  const mutationDefaults = getPostApiSwissIdEditMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSwissIdScheduleNextRoundMutationKey() {
  return ['api', '/api/swiss/{id}/schedule-next-round', 'POST'] as const
}

export function getPostApiSwissIdScheduleNextRoundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSwissIdScheduleNextRoundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .swiss(toValue(params))
        ['schedule-next-round'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSwissIdScheduleNextRound<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.swiss>['schedule-next-round']['post']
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
  const mutationDefaults = getPostApiSwissIdScheduleNextRoundMutationOptions<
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

export function getPostApiSwissIdJoinMutationKey() {
  return ['api', '/api/swiss/{id}/join', 'POST'] as const
}

export function getPostApiSwissIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.swiss>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.swiss>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSwissIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.swiss(toValue(params)).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSwissIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.swiss>['join']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.swiss>['join']['post']>[1]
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
  const mutationDefaults = getPostApiSwissIdJoinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSwissIdWithdrawMutationKey() {
  return ['api', '/api/swiss/{id}/withdraw', 'POST'] as const
}

export function getPostApiSwissIdWithdrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.swiss>['withdraw']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.swiss>['withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSwissIdWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.swiss(toValue(params)).withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSwissIdWithdraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['withdraw']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.swiss>['withdraw']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.swiss>['withdraw']['post']>[1]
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
  const mutationDefaults = getPostApiSwissIdWithdrawMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSwissIdTerminateMutationKey() {
  return ['api', '/api/swiss/{id}/terminate', 'POST'] as const
}

export function getPostApiSwissIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['terminate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.swiss>['terminate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.swiss>['terminate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSwissIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.swiss(toValue(params)).terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSwissIdTerminate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['terminate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.swiss>['terminate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.swiss>['terminate']['post']>[1]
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
  const mutationDefaults = getPostApiSwissIdTerminateMutationOptions<TError, TOnMutateResult>(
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

export function getApiSwissIdGamesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: Parameters<ReturnType<typeof client.api.swiss>['games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/swiss/{id}/games', toValue(params), keyArgs] as const
}

export function getApiSwissIdGamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: Parameters<ReturnType<typeof client.api.swiss>['games']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSwissIdGamesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .swiss(toValue(params))
        .games.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSwissIdGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSwissIdGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.swiss>['games']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSwissIdGamesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .swiss(toValue(params))
          .games.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSwissIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: Parameters<ReturnType<typeof client.api.swiss>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/swiss/{id}/results', toValue(params), keyArgs] as const
}

export function getApiSwissIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: Parameters<ReturnType<typeof client.api.swiss>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSwissIdResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .swiss(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSwissIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.swiss>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSwissIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.swiss>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSwissIdResultsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .swiss(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTeamTeamIdSwissQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['swiss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/swiss', toValue(params), keyArgs] as const
}

export function getApiTeamTeamIdSwissQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['swiss']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamTeamIdSwissQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .swiss.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamTeamIdSwiss<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamTeamIdSwissQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['swiss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamTeamIdSwissQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .team(toValue(params))
          .swiss.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiStudyMutationKey() {
  return ['api', '/api/study', 'POST'] as const
}

export function getPostApiStudyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.study.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.study.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.study.post>[0]
      options?: Parameters<typeof client.api.study.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStudyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.study.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStudy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.study.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.study.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.study.post>[0]
            options?: Parameters<typeof client.api.study.post>[1]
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
  const mutationDefaults = getPostApiStudyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiStudyStudyIdImportPgnMutationKey() {
  return ['api', '/api/study/{studyId}/import-pgn', 'POST'] as const
}

export function getPostApiStudyStudyIdImportPgnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study>['import-pgn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.study>['import-pgn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.study>['import-pgn']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.study>['import-pgn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStudyStudyIdImportPgnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .study(toValue(params))
        ['import-pgn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStudyStudyIdImportPgn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study>['import-pgn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study>['import-pgn']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.study>['import-pgn']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.study>['import-pgn']['post']>[1]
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
  const mutationDefaults = getPostApiStudyStudyIdImportPgnMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiStudyStudyIdChapterIdTagsMutationKey() {
  return ['api', '/api/study/{studyId}/{chapterId}/tags', 'POST'] as const
}

export function getPostApiStudyStudyIdChapterIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.study>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStudyStudyIdChapterIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .study(toValue(params))(toValue(params2))
        .tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStudyStudyIdChapterIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.study>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>[1]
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
  const mutationDefaults = getPostApiStudyStudyIdChapterIdTagsMutationOptions<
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

export function getPostApiStudyStudyIdChapterIdMovesMutationKey() {
  return ['api', '/api/study/{studyId}/{chapterId}/moves', 'POST'] as const
}

export function getPostApiStudyStudyIdChapterIdMovesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.study>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStudyStudyIdChapterIdMovesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .study(toValue(params))(toValue(params2))
        .moves.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStudyStudyIdChapterIdMoves<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.study>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.study>>['moves']['post']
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
  const mutationDefaults = getPostApiStudyStudyIdChapterIdMovesMutationOptions<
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

export function getApiStudyByUsernameExportPgnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study.by>[0]>,
  options?: Parameters<ReturnType<typeof client.api.study.by>['export.pgn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/study/by/{username}/export.pgn', toValue(params), keyArgs] as const
}

export function getApiStudyByUsernameExportPgnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study.by>[0]>,
  options?: Parameters<ReturnType<typeof client.api.study.by>['export.pgn']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiStudyByUsernameExportPgnQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.study
        .by(toValue(params))
        ['export.pgn'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStudyByUsernameExportPgn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study.by>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStudyByUsernameExportPgnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.study.by>['export.pgn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiStudyByUsernameExportPgnQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.study
          .by(toValue(params))
          ['export.pgn'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStudyByUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study.by>[0]>,
  options?: Parameters<ReturnType<typeof client.api.study.by>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/study/by/{username}', toValue(params), keyArgs] as const
}

export function getApiStudyByUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study.by>[0]>,
  options?: Parameters<ReturnType<typeof client.api.study.by>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiStudyByUsernameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.study
        .by(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStudyByUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study.by>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStudyByUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.study.by>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiStudyByUsernameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.study
          .by(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiStudyStudyIdChapterIdMutationKey() {
  return ['api', '/api/study/{studyId}/{chapterId}', 'DELETE'] as const
}

export function getDeleteApiStudyStudyIdChapterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.study>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiStudyStudyIdChapterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .study(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiStudyStudyIdChapterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.study>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.study>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.study>>['delete']>[1]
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
  const mutationDefaults = getDeleteApiStudyStudyIdChapterIdMutationOptions<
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

export function getApiBroadcastQueryKey(options?: Parameters<typeof client.api.broadcast.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast', keyArgs] as const
}

export function getApiBroadcastQueryOptions(
  options?: Parameters<typeof client.api.broadcast.get>[0],
) {
  return {
    queryKey: getApiBroadcastQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.broadcast.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcast<
  TData = Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
          ReturnType<typeof getApiBroadcastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.broadcast.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBroadcastQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.broadcast.get({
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

export function getApiBroadcastTopQueryKey(
  options?: Parameters<typeof client.api.broadcast.top.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/top', keyArgs] as const
}

export function getApiBroadcastTopQueryOptions(
  options?: Parameters<typeof client.api.broadcast.top.get>[0],
) {
  return {
    queryKey: getApiBroadcastTopQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.broadcast.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcastTop<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.broadcast.top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.broadcast.top.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.broadcast.top.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBroadcastTopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.broadcast.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBroadcastTopQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.broadcast.top.get({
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

export function getApiBroadcastByUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.by>[0]>,
  options?: Parameters<ReturnType<typeof client.api.broadcast.by>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/by/{username}', toValue(params), keyArgs] as const
}

export function getApiBroadcastByUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.by>[0]>,
  options?: Parameters<ReturnType<typeof client.api.broadcast.by>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBroadcastByUsernameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.broadcast
        .by(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcastByUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.by>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBroadcastByUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.broadcast.by>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBroadcastByUsernameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.broadcast
          .by(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiBroadcastSearchQueryKey(
  options?: Parameters<typeof client.api.broadcast.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/search', keyArgs] as const
}

export function getApiBroadcastSearchQueryOptions(
  options?: Parameters<typeof client.api.broadcast.search.get>[0],
) {
  return {
    queryKey: getApiBroadcastSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.broadcast.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcastSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.broadcast.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.broadcast.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.broadcast.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBroadcastSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.broadcast.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBroadcastSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.broadcast.search.get({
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

export function getPostBroadcastNewMutationKey() {
  return ['broadcast', '/broadcast/new', 'POST'] as const
}

export function getPostBroadcastNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.broadcast.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.broadcast.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.broadcast.new.post>[0]
      options?: Parameters<typeof client.broadcast.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcast.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastNew<
  TError = Exclude<Awaited<ReturnType<typeof client.broadcast.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.broadcast.new.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.broadcast.new.post>[0]
            options?: Parameters<typeof client.broadcast.new.post>[1]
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
  const mutationDefaults = getPostBroadcastNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBroadcastBroadcastTournamentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast>[0]>,
) {
  return ['api', '/api/broadcast/{broadcastTournamentId}', toValue(params)] as const
}

export function getApiBroadcastBroadcastTournamentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast>[0]>,
  options?: Parameters<ReturnType<typeof client.api.broadcast>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBroadcastBroadcastTournamentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .broadcast(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcastBroadcastTournamentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBroadcastBroadcastTournamentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.broadcast>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBroadcastBroadcastTournamentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .broadcast(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBroadcastBroadcastTournamentIdPlayersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
) {
  return ['broadcast', '/broadcast/{broadcastTournamentId}/players', toValue(params)] as const
}

export function getBroadcastBroadcastTournamentIdPlayersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  options?: Parameters<ReturnType<typeof client.broadcast>['players']['get']>[0],
) {
  return {
    queryKey: computed(() => getBroadcastBroadcastTournamentIdPlayersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .broadcast(toValue(params))
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcastBroadcastTournamentIdPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBroadcastBroadcastTournamentIdPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcast>['players']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBroadcastBroadcastTournamentIdPlayersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .broadcast(toValue(params))
          .players.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.broadcast>['players']>[0]>,
) {
  return [
    'broadcast',
    '/broadcast/{broadcastTournamentId}/players/{playerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.broadcast>['players']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .broadcast(toValue(params))
        .players(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcastBroadcastTournamentIdPlayersPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.broadcast>['players']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .broadcast(toValue(params))
          .players(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
) {
  return [
    'broadcast',
    '/broadcast/{broadcastTournamentId}/teams/standings',
    toValue(params),
  ] as const
}

export function getBroadcastBroadcastTournamentIdTeamsStandingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  options?: Parameters<ReturnType<typeof client.broadcast>['teams']['standings']['get']>[0],
) {
  return {
    queryKey: computed(() => getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .broadcast(toValue(params))
        .teams.standings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBroadcastBroadcastTournamentIdTeamsStandings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcast>['teams']['standings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .broadcast(toValue(params))
          .teams.standings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBroadcastBroadcastTournamentIdEditMutationKey() {
  return ['broadcast', '/broadcast/{broadcastTournamentId}/edit', 'POST'] as const
}

export function getPostBroadcastBroadcastTournamentIdEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcast>['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.broadcast>['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.broadcast>['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastBroadcastTournamentIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcast(toValue(params)).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastBroadcastTournamentIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['edit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.broadcast>['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.broadcast>['edit']['post']>[1]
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
  const mutationDefaults = getPostBroadcastBroadcastTournamentIdEditMutationOptions<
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

export function getPostBroadcastBroadcastTournamentIdNewMutationKey() {
  return ['broadcast', '/broadcast/{broadcastTournamentId}/new', 'POST'] as const
}

export function getPostBroadcastBroadcastTournamentIdNewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcast>['new']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.broadcast>['new']['post']>[0]
      options?: Parameters<ReturnType<typeof client.broadcast>['new']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastBroadcastTournamentIdNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcast(toValue(params)).new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastBroadcastTournamentIdNew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['new']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.broadcast>['new']['post']>[0]
            options?: Parameters<ReturnType<typeof client.broadcast>['new']['post']>[1]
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
  const mutationDefaults = getPostBroadcastBroadcastTournamentIdNewMutationOptions<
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

export function getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.broadcast>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.broadcast>>>[0]>,
) {
  return [
    'api',
    '/api/broadcast/{broadcastTournamentSlug}/{broadcastRoundSlug}/{broadcastRoundId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.broadcast>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.broadcast>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .broadcast(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.broadcast>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.broadcast>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .broadcast(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBroadcastRoundBroadcastRoundIdEditMutationKey() {
  return ['broadcast', '/broadcast/round/{broadcastRoundId}/edit', 'POST'] as const
}

export function getPostBroadcastRoundBroadcastRoundIdEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast.round>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.broadcast.round>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcast.round>['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.broadcast.round>['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.broadcast.round>['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBroadcastRoundBroadcastRoundIdEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.broadcast.round(toValue(params)).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBroadcastRoundBroadcastRoundIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast.round>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.broadcast.round>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast.round>['edit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.broadcast.round>['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.broadcast.round>['edit']['post']>[1]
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
  const mutationDefaults = getPostBroadcastRoundBroadcastRoundIdEditMutationOptions<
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

export function getPostApiBroadcastRoundBroadcastRoundIdResetMutationKey() {
  return ['api', '/api/broadcast/round/{broadcastRoundId}/reset', 'POST'] as const
}

export function getPostApiBroadcastRoundBroadcastRoundIdResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.round>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.broadcast.round>['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.broadcast.round>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBroadcastRoundBroadcastRoundIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.broadcast
        .round(toValue(params))
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBroadcastRoundBroadcastRoundIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.round>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.broadcast.round>['reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.broadcast.round>['reset']['post']>[1]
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
  const mutationDefaults = getPostApiBroadcastRoundBroadcastRoundIdResetMutationOptions<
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

export function getPostApiBroadcastRoundBroadcastRoundIdPushMutationKey() {
  return ['api', '/api/broadcast/round/{broadcastRoundId}/push', 'POST'] as const
}

export function getPostApiBroadcastRoundBroadcastRoundIdPushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.round>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['push']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.broadcast.round>['push']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.broadcast.round>['push']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBroadcastRoundBroadcastRoundIdPushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.broadcast
        .round(toValue(params))
        .push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBroadcastRoundBroadcastRoundIdPush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.broadcast.round>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['push']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.broadcast.round>['push']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.broadcast.round>['push']['post']>[1]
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
  const mutationDefaults = getPostApiBroadcastRoundBroadcastRoundIdPushMutationOptions<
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

export function getApiBroadcastMyRoundsQueryKey(
  options?: Parameters<(typeof client.api.broadcast)['my-rounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/my-rounds', keyArgs] as const
}

export function getApiBroadcastMyRoundsQueryOptions(
  options?: Parameters<(typeof client.api.broadcast)['my-rounds']['get']>[0],
) {
  return {
    queryKey: getApiBroadcastMyRoundsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.broadcast['my-rounds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBroadcastMyRounds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBroadcastMyRoundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.broadcast)['my-rounds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBroadcastMyRoundsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.broadcast['my-rounds'].get({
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

export function getApiFidePlayerPlayerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fide.player>[0]>,
) {
  return ['api', '/api/fide/player/{playerId}', toValue(params)] as const
}

export function getApiFidePlayerPlayerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fide.player>[0]>,
  options?: Parameters<ReturnType<typeof client.api.fide.player>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFidePlayerPlayerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.fide
        .player(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFidePlayerPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fide.player>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFidePlayerPlayerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fide.player>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFidePlayerPlayerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.fide
          .player(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFidePlayerPlayerIdRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fide.player>[0]>,
) {
  return ['api', '/api/fide/player/{playerId}/ratings', toValue(params)] as const
}

export function getApiFidePlayerPlayerIdRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fide.player>[0]>,
  options?: Parameters<ReturnType<typeof client.api.fide.player>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFidePlayerPlayerIdRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.fide
        .player(toValue(params))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFidePlayerPlayerIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fide.player>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFidePlayerPlayerIdRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fide.player>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFidePlayerPlayerIdRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.fide
          .player(toValue(params))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFidePlayerQueryKey(
  options: Parameters<typeof client.api.fide.player.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fide/player', keyArgs] as const
}

export function getApiFidePlayerQueryOptions(
  options: Parameters<typeof client.api.fide.player.get>[0],
) {
  return {
    queryKey: getApiFidePlayerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.fide.player.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFidePlayer<
  TData = Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.fide.player.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
          ReturnType<typeof getApiFidePlayerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.fide.player.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFidePlayerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.fide.player.get({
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

export function getApiSimulQueryKey() {
  return ['api', '/api/simul'] as const
}

export function getApiSimulQueryOptions(options?: Parameters<typeof client.api.simul.get>[0]) {
  return {
    queryKey: getApiSimulQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.simul.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSimul<
  TData = Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.simul.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSimulQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.simul.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSimulQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.simul.get({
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

export function getApiTeamTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
) {
  return ['api', '/api/team/{teamId}', toValue(params)] as const
}

export function getApiTeamTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamTeamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamTeamIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .team(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTeamAllQueryKey(options?: Parameters<typeof client.api.team.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/all', keyArgs] as const
}

export function getApiTeamAllQueryOptions(options?: Parameters<typeof client.api.team.all.get>[0]) {
  return {
    queryKey: getApiTeamAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.team.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.team.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTeamAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.team.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTeamAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.team.all.get({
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

export function getApiTeamOfUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team.of>[0]>,
) {
  return ['api', '/api/team/of/{username}', toValue(params)] as const
}

export function getApiTeamOfUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team.of>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team.of>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamOfUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.team
        .of(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamOfUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team.of>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamOfUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team.of>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamOfUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.team
          .of(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTeamSearchQueryKey(
  options?: Parameters<typeof client.api.team.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/search', keyArgs] as const
}

export function getApiTeamSearchQueryOptions(
  options?: Parameters<typeof client.api.team.search.get>[0],
) {
  return {
    queryKey: getApiTeamSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.team.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamSearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.team.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTeamSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.team.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTeamSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.team.search.get({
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

export function getApiTeamTeamIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/users', toValue(params), keyArgs] as const
}

export function getApiTeamTeamIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamTeamIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamTeamIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamTeamIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamTeamIdUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .team(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTeamTeamIdArenaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['arena']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/arena', toValue(params), keyArgs] as const
}

export function getApiTeamTeamIdArenaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['arena']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamTeamIdArenaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .arena.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamTeamIdArena<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamTeamIdArenaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['arena']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamTeamIdArenaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .team(toValue(params))
          .arena.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTeamTeamIdJoinMutationKey() {
  return ['team', '/team/{teamId}/join', 'POST'] as const
}

export function getPostTeamTeamIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.team>['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.team>['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamTeamIdJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team(toValue(params)).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamTeamIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.team>['join']['post']>[0]
            options?: Parameters<ReturnType<typeof client.team>['join']['post']>[1]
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
  const mutationDefaults = getPostTeamTeamIdJoinMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTeamTeamIdQuitMutationKey() {
  return ['team', '/team/{teamId}/quit', 'POST'] as const
}

export function getPostTeamTeamIdQuitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['quit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['quit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.team>['quit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.team>['quit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamTeamIdQuitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team(toValue(params)).quit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamTeamIdQuit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['quit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['quit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.team>['quit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.team>['quit']['post']>[1]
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
  const mutationDefaults = getPostTeamTeamIdQuitMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTeamTeamIdRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/requests', toValue(params), keyArgs] as const
}

export function getApiTeamTeamIdRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: Parameters<ReturnType<typeof client.api.team>['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamTeamIdRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamTeamIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamTeamIdRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamTeamIdRequestsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .team(toValue(params))
          .requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiTeamTeamIdRequestUserIdAcceptMutationKey() {
  return ['api', '/api/team/{teamId}/request/{userId}/accept', 'POST'] as const
}

export function getPostApiTeamTeamIdRequestUserIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.team>['request']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTeamTeamIdRequestUserIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .request(toValue(params2))
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTeamTeamIdRequestUserIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.team>['request']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']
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
  const mutationDefaults = getPostApiTeamTeamIdRequestUserIdAcceptMutationOptions<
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

export function getPostApiTeamTeamIdRequestUserIdDeclineMutationKey() {
  return ['api', '/api/team/{teamId}/request/{userId}/decline', 'POST'] as const
}

export function getPostApiTeamTeamIdRequestUserIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.team>['request']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTeamTeamIdRequestUserIdDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .request(toValue(params2))
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTeamTeamIdRequestUserIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.team>['request']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']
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
  const mutationDefaults = getPostApiTeamTeamIdRequestUserIdDeclineMutationOptions<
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

export function getPostApiTeamTeamIdKickUserIdMutationKey() {
  return ['api', '/api/team/{teamId}/kick/{userId}', 'POST'] as const
}

export function getPostApiTeamTeamIdKickUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.team>['kick']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTeamTeamIdKickUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .team(toValue(params))
        .kick(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTeamTeamIdKickUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.team>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.team>['kick']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>[1]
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
  const mutationDefaults = getPostApiTeamTeamIdKickUserIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getTeamUpdatesQueryKey(options?: Parameters<typeof client.team.updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/updates', keyArgs] as const
}

export function getTeamUpdatesQueryOptions(
  options?: Parameters<typeof client.team.updates.get>[0],
) {
  return {
    queryKey: getTeamUpdatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team.updates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.updates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamUpdatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team.updates.get({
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

export function getTeamUpdatesTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team.updates>[0]>,
  options?: Parameters<ReturnType<typeof client.team.updates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/updates/{teamId}', toValue(params), keyArgs] as const
}

export function getTeamUpdatesTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team.updates>[0]>,
  options?: Parameters<ReturnType<typeof client.team.updates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamUpdatesTeamIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team
        .updates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamUpdatesTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team.updates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamUpdatesTeamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamUpdatesTeamIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team
          .updates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTeamTeamIdPmAllMutationKey() {
  return ['team', '/team/{teamId}/pm-all', 'POST'] as const
}

export function getPostTeamTeamIdPmAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['pm-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team>['pm-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.team>['pm-all']['post']>[0]
      options?: Parameters<ReturnType<typeof client.team>['pm-all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamTeamIdPmAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team(toValue(params))['pm-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamTeamIdPmAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['pm-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['pm-all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.team>['pm-all']['post']>[0]
            options?: Parameters<ReturnType<typeof client.team>['pm-all']['post']>[1]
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
  const mutationDefaults = getPostTeamTeamIdPmAllMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiStreamerLiveQueryKey() {
  return ['api', '/api/streamer/live'] as const
}

export function getApiStreamerLiveQueryOptions(
  options?: Parameters<typeof client.api.streamer.live.get>[0],
) {
  return {
    queryKey: getApiStreamerLiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.streamer.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiStreamerLive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.streamer.live.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.streamer.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.streamer.live.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.streamer.live.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStreamerLiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.streamer.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiStreamerLiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.streamer.live.get({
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

export function getApiCrosstableUser1User2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.crosstable>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.crosstable>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/crosstable/{user1}/{user2}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiCrosstableUser1User2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.crosstable>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.crosstable>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCrosstableUser1User2QueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .crosstable(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCrosstableUser1User2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.crosstable>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.crosstable>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCrosstableUser1User2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCrosstableUser1User2QueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .crosstable(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPlayerAutocompleteQueryKey(
  options: Parameters<typeof client.api.player.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/player/autocomplete', keyArgs] as const
}

export function getApiPlayerAutocompleteQueryOptions(
  options: Parameters<typeof client.api.player.autocomplete.get>[0],
) {
  return {
    queryKey: getApiPlayerAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.player.autocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPlayerAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.player.autocomplete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPlayerAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.player.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPlayerAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.player.autocomplete.get({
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

export function getApiUserUsernameNoteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
) {
  return ['api', '/api/user/{username}/note', toValue(params)] as const
}

export function getApiUserUsernameNoteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user>['note']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserUsernameNoteQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user(toValue(params))
        .note.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserUsernameNote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserUsernameNoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['note']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameNoteQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user(toValue(params))
          .note.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiUserUsernameNoteMutationKey() {
  return ['api', '/api/user/{username}/note', 'POST'] as const
}

export function getPostApiUserUsernameNoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['note']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['note']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserUsernameNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(toValue(params)).note.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserUsernameNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.user>['note']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.user>['note']['post']>[1]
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
  const mutationDefaults = getPostApiUserUsernameNoteMutationOptions<TError, TOnMutateResult>(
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

export function getApiRelFollowingQueryKey() {
  return ['api', '/api/rel/following'] as const
}

export function getApiRelFollowingQueryOptions(
  options?: Parameters<typeof client.api.rel.following.get>[0],
) {
  return {
    queryKey: getApiRelFollowingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.rel.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRelFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rel.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rel.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rel.following.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.rel.following.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRelFollowingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rel.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRelFollowingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.rel.following.get({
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

export function getPostApiRelFollowUsernameMutationKey() {
  return ['api', '/api/rel/follow/{username}', 'POST'] as const
}

export function getPostApiRelFollowUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.follow>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rel.follow>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rel.follow>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rel.follow>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rel.follow>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRelFollowUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rel.follow(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRelFollowUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.follow>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rel.follow>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rel.follow>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rel.follow>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.rel.follow>['post']>[1]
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
  const mutationDefaults = getPostApiRelFollowUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRelUnfollowUsernameMutationKey() {
  return ['api', '/api/rel/unfollow/{username}', 'POST'] as const
}

export function getPostApiRelUnfollowUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.unfollow>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rel.unfollow>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rel.unfollow>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rel.unfollow>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rel.unfollow>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRelUnfollowUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rel.unfollow(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRelUnfollowUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.unfollow>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rel.unfollow>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rel.unfollow>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rel.unfollow>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.rel.unfollow>['post']>[1]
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
  const mutationDefaults = getPostApiRelUnfollowUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRelBlockUsernameMutationKey() {
  return ['api', '/api/rel/block/{username}', 'POST'] as const
}

export function getPostApiRelBlockUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.block>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rel.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rel.block>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rel.block>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rel.block>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRelBlockUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rel.block(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRelBlockUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.block>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rel.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rel.block>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rel.block>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.rel.block>['post']>[1]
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
  const mutationDefaults = getPostApiRelBlockUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRelUnblockUsernameMutationKey() {
  return ['api', '/api/rel/unblock/{username}', 'POST'] as const
}

export function getPostApiRelUnblockUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.unblock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.rel.unblock>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rel.unblock>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.rel.unblock>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.rel.unblock>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRelUnblockUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.rel.unblock(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRelUnblockUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.unblock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rel.unblock>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rel.unblock>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.rel.unblock>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.rel.unblock>['post']>[1]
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
  const mutationDefaults = getPostApiRelUnblockUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getApiStreamEventQueryKey() {
  return ['api', '/api/stream/event'] as const
}

export function getApiStreamEventQueryOptions(
  options?: Parameters<typeof client.api.stream.event.get>[0],
) {
  return {
    queryKey: getApiStreamEventQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.stream.event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiStreamEvent<
  TData = Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.stream.event.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
          ReturnType<typeof getApiStreamEventQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.stream.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiStreamEventQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.stream.event.get({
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

export function getPostApiBoardSeekMutationKey() {
  return ['api', '/api/board/seek', 'POST'] as const
}

export function getPostApiBoardSeekMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.board.seek.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.board.seek.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.board.seek.post>[0]
      options?: Parameters<typeof client.api.board.seek.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardSeekMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board.seek.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardSeek<
  TError = Exclude<Awaited<ReturnType<typeof client.api.board.seek.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.board.seek.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.board.seek.post>[0]
            options?: Parameters<typeof client.api.board.seek.post>[1]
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
  const mutationDefaults = getPostApiBoardSeekMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBoardGameStreamGameIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game.stream>[0]>,
) {
  return ['api', '/api/board/game/stream/{gameId}', toValue(params)] as const
}

export function getApiBoardGameStreamGameIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game.stream>[0]>,
  options?: Parameters<ReturnType<typeof client.api.board.game.stream>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBoardGameStreamGameIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.board.game
        .stream(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBoardGameStreamGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game.stream>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBoardGameStreamGameIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.board.game.stream>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBoardGameStreamGameIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.board.game
          .stream(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiBoardGameGameIdMoveMoveMutationKey() {
  return ['api', '/api/board/game/{gameId}/move/{move}', 'POST'] as const
}

export function getPostApiBoardGameGameIdMoveMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.board.game>['move']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdMoveMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        .move(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdMoveMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.board.game>['move']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']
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
  const mutationDefaults = getPostApiBoardGameGameIdMoveMoveMutationOptions<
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

export function getApiBoardGameGameIdChatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
) {
  return ['api', '/api/board/game/{gameId}/chat', toValue(params)] as const
}

export function getApiBoardGameGameIdChatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: Parameters<ReturnType<typeof client.api.board.game>['chat']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBoardGameGameIdChatQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBoardGameGameIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBoardGameGameIdChatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.board.game>['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBoardGameGameIdChatQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.board
          .game(toValue(params))
          .chat.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiBoardGameGameIdChatMutationKey() {
  return ['api', '/api/board/game/{gameId}/chat', 'POST'] as const
}

export function getPostApiBoardGameGameIdChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.board.game>['chat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.board.game>['chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board.game(toValue(params)).chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.board.game>['chat']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.board.game>['chat']['post']>[1]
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
  const mutationDefaults = getPostApiBoardGameGameIdChatMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBoardGameGameIdAbortMutationKey() {
  return ['api', '/api/board/game/{gameId}/abort', 'POST'] as const
}

export function getPostApiBoardGameGameIdAbortMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.board.game>['abort']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.board.game>['abort']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board.game(toValue(params)).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['abort']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.board.game>['abort']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.board.game>['abort']['post']>[1]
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
  const mutationDefaults = getPostApiBoardGameGameIdAbortMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBoardGameGameIdResignMutationKey() {
  return ['api', '/api/board/game/{gameId}/resign', 'POST'] as const
}

export function getPostApiBoardGameGameIdResignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['resign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['resign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.board.game>['resign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.board.game>['resign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdResignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        .resign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdResign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['resign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['resign']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.board.game>['resign']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.board.game>['resign']['post']>[1]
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
  const mutationDefaults = getPostApiBoardGameGameIdResignMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBoardGameGameIdDrawAcceptMutationKey() {
  return ['api', '/api/board/game/{gameId}/draw/{accept}', 'POST'] as const
}

export function getPostApiBoardGameGameIdDrawAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.board.game>['draw']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdDrawAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        .draw(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdDrawAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.board.game>['draw']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']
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
  const mutationDefaults = getPostApiBoardGameGameIdDrawAcceptMutationOptions<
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

export function getPostApiBoardGameGameIdTakebackAcceptMutationKey() {
  return ['api', '/api/board/game/{gameId}/takeback/{accept}', 'POST'] as const
}

export function getPostApiBoardGameGameIdTakebackAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.board.game>['takeback']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdTakebackAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        .takeback(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdTakebackAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.board.game>['takeback']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']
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
  const mutationDefaults = getPostApiBoardGameGameIdTakebackAcceptMutationOptions<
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

export function getPostApiBoardGameGameIdClaimVictoryMutationKey() {
  return ['api', '/api/board/game/{gameId}/claim-victory', 'POST'] as const
}

export function getPostApiBoardGameGameIdClaimVictoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-victory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.board.game>['claim-victory']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.board.game>['claim-victory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdClaimVictoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        ['claim-victory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdClaimVictory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-victory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.board.game>['claim-victory']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.board.game>['claim-victory']['post']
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
  const mutationDefaults = getPostApiBoardGameGameIdClaimVictoryMutationOptions<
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

export function getPostApiBoardGameGameIdClaimDrawMutationKey() {
  return ['api', '/api/board/game/{gameId}/claim-draw', 'POST'] as const
}

export function getPostApiBoardGameGameIdClaimDrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-draw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.board.game>['claim-draw']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.board.game>['claim-draw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdClaimDrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        ['claim-draw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdClaimDraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-draw']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.board.game>['claim-draw']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.board.game>['claim-draw']['post']>[1]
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
  const mutationDefaults = getPostApiBoardGameGameIdClaimDrawMutationOptions<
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

export function getPostApiBoardGameGameIdBerserkMutationKey() {
  return ['api', '/api/board/game/{gameId}/berserk', 'POST'] as const
}

export function getPostApiBoardGameGameIdBerserkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['berserk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['berserk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.board.game>['berserk']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.board.game>['berserk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBoardGameGameIdBerserkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.board
        .game(toValue(params))
        .berserk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBoardGameGameIdBerserk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['berserk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.board.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['berserk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.board.game>['berserk']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.board.game>['berserk']['post']>[1]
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
  const mutationDefaults = getPostApiBoardGameGameIdBerserkMutationOptions<TError, TOnMutateResult>(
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

export function getApiBotOnlineQueryKey(options?: Parameters<typeof client.api.bot.online.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bot/online', keyArgs] as const
}

export function getApiBotOnlineQueryOptions(
  options?: Parameters<typeof client.api.bot.online.get>[0],
) {
  return {
    queryKey: getApiBotOnlineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.bot.online.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBotOnline<
  TData = Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bot.online.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
          ReturnType<typeof getApiBotOnlineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bot.online.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBotOnlineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.bot.online.get({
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

export function getPostApiBotAccountUpgradeMutationKey() {
  return ['api', '/api/bot/account/upgrade', 'POST'] as const
}

export function getPostApiBotAccountUpgradeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bot.account.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.bot.account.upgrade.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.bot.account.upgrade.post>[0]
      options?: Parameters<typeof client.api.bot.account.upgrade.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotAccountUpgradeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot.account.upgrade.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotAccountUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bot.account.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.bot.account.upgrade.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.bot.account.upgrade.post>[0]
            options?: Parameters<typeof client.api.bot.account.upgrade.post>[1]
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
  const mutationDefaults = getPostApiBotAccountUpgradeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBotGameStreamGameIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game.stream>[0]>,
) {
  return ['api', '/api/bot/game/stream/{gameId}', toValue(params)] as const
}

export function getApiBotGameStreamGameIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game.stream>[0]>,
  options?: Parameters<ReturnType<typeof client.api.bot.game.stream>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBotGameStreamGameIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.bot.game
        .stream(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBotGameStreamGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game.stream>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBotGameStreamGameIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bot.game.stream>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBotGameStreamGameIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.bot.game
          .stream(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiBotGameGameIdMoveMoveMutationKey() {
  return ['api', '/api/bot/game/{gameId}/move/{move}', 'POST'] as const
}

export function getPostApiBotGameGameIdMoveMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.bot.game>['move']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdMoveMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot
        .game(toValue(params))
        .move(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdMoveMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.bot.game>['move']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']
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
  const mutationDefaults = getPostApiBotGameGameIdMoveMoveMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getApiBotGameGameIdChatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
) {
  return ['api', '/api/bot/game/{gameId}/chat', toValue(params)] as const
}

export function getApiBotGameGameIdChatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: Parameters<ReturnType<typeof client.api.bot.game>['chat']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBotGameGameIdChatQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.bot
        .game(toValue(params))
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBotGameGameIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBotGameGameIdChatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bot.game>['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBotGameGameIdChatQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.bot
          .game(toValue(params))
          .chat.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiBotGameGameIdChatMutationKey() {
  return ['api', '/api/bot/game/{gameId}/chat', 'POST'] as const
}

export function getPostApiBotGameGameIdChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.bot.game>['chat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.bot.game>['chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot.game(toValue(params)).chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.bot.game>['chat']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.bot.game>['chat']['post']>[1]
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
  const mutationDefaults = getPostApiBotGameGameIdChatMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBotGameGameIdAbortMutationKey() {
  return ['api', '/api/bot/game/{gameId}/abort', 'POST'] as const
}

export function getPostApiBotGameGameIdAbortMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.bot.game>['abort']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.bot.game>['abort']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot.game(toValue(params)).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['abort']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.bot.game>['abort']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.bot.game>['abort']['post']>[1]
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
  const mutationDefaults = getPostApiBotGameGameIdAbortMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBotGameGameIdResignMutationKey() {
  return ['api', '/api/bot/game/{gameId}/resign', 'POST'] as const
}

export function getPostApiBotGameGameIdResignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['resign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['resign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.bot.game>['resign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.bot.game>['resign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdResignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot.game(toValue(params)).resign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdResign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['resign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['resign']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.bot.game>['resign']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.bot.game>['resign']['post']>[1]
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
  const mutationDefaults = getPostApiBotGameGameIdResignMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBotGameGameIdDrawAcceptMutationKey() {
  return ['api', '/api/bot/game/{gameId}/draw/{accept}', 'POST'] as const
}

export function getPostApiBotGameGameIdDrawAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.bot.game>['draw']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdDrawAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot
        .game(toValue(params))
        .draw(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdDrawAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.bot.game>['draw']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']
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
  const mutationDefaults = getPostApiBotGameGameIdDrawAcceptMutationOptions<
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

export function getPostApiBotGameGameIdTakebackAcceptMutationKey() {
  return ['api', '/api/bot/game/{gameId}/takeback/{accept}', 'POST'] as const
}

export function getPostApiBotGameGameIdTakebackAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.bot.game>['takeback']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdTakebackAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot
        .game(toValue(params))
        .takeback(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdTakebackAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.bot.game>['takeback']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']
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
  const mutationDefaults = getPostApiBotGameGameIdTakebackAcceptMutationOptions<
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

export function getPostApiBotGameGameIdClaimVictoryMutationKey() {
  return ['api', '/api/bot/game/{gameId}/claim-victory', 'POST'] as const
}

export function getPostApiBotGameGameIdClaimVictoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdClaimVictoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot
        .game(toValue(params))
        ['claim-victory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdClaimVictory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>[1]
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
  const mutationDefaults = getPostApiBotGameGameIdClaimVictoryMutationOptions<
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

export function getPostApiBotGameGameIdClaimDrawMutationKey() {
  return ['api', '/api/bot/game/{gameId}/claim-draw', 'POST'] as const
}

export function getPostApiBotGameGameIdClaimDrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBotGameGameIdClaimDrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.bot
        .game(toValue(params))
        ['claim-draw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBotGameGameIdClaimDraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bot.game>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>[1]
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
  const mutationDefaults = getPostApiBotGameGameIdClaimDrawMutationOptions<TError, TOnMutateResult>(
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

export function getApiChallengeQueryKey() {
  return ['api', '/api/challenge'] as const
}

export function getApiChallengeQueryOptions(
  options?: Parameters<typeof client.api.challenge.get>[0],
) {
  return {
    queryKey: getApiChallengeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.challenge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiChallenge<
  TData = Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
          ReturnType<typeof getApiChallengeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.challenge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiChallengeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.challenge.get({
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

export function getPostApiChallengeUsernameMutationKey() {
  return ['api', '/api/challenge/{username}', 'POST'] as const
}

export function getPostApiChallengeUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.challenge>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.challenge>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.challenge>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.challenge(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.challenge>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.challenge>['post']>[1]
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
  const mutationDefaults = getPostApiChallengeUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getApiChallengeChallengeIdShowQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
) {
  return ['api', '/api/challenge/{challengeId}/show', toValue(params)] as const
}

export function getApiChallengeChallengeIdShowQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: Parameters<ReturnType<typeof client.api.challenge>['show']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiChallengeChallengeIdShowQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .challenge(toValue(params))
        .show.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiChallengeChallengeIdShow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiChallengeChallengeIdShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.challenge>['show']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiChallengeChallengeIdShowQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .challenge(toValue(params))
          .show.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiChallengeChallengeIdAcceptMutationKey() {
  return ['api', '/api/challenge/{challengeId}/accept', 'POST'] as const
}

export function getPostApiChallengeChallengeIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.challenge>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.challenge>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.challenge>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeChallengeIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.challenge(toValue(params)).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeChallengeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['accept']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.challenge>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.challenge>['accept']['post']>[1]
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
  const mutationDefaults = getPostApiChallengeChallengeIdAcceptMutationOptions<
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

export function getPostApiChallengeChallengeIdDeclineMutationKey() {
  return ['api', '/api/challenge/{challengeId}/decline', 'POST'] as const
}

export function getPostApiChallengeChallengeIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.challenge>['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.challenge>['decline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.challenge>['decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeChallengeIdDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .challenge(toValue(params))
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeChallengeIdDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['decline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.challenge>['decline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.challenge>['decline']['post']>[1]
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
  const mutationDefaults = getPostApiChallengeChallengeIdDeclineMutationOptions<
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

export function getPostApiChallengeChallengeIdCancelMutationKey() {
  return ['api', '/api/challenge/{challengeId}/cancel', 'POST'] as const
}

export function getPostApiChallengeChallengeIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.challenge>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.challenge>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.challenge>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeChallengeIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.challenge(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeChallengeIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.challenge>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.challenge>['cancel']['post']>[1]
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
  const mutationDefaults = getPostApiChallengeChallengeIdCancelMutationOptions<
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

export function getPostApiChallengeAiMutationKey() {
  return ['api', '/api/challenge/ai', 'POST'] as const
}

export function getPostApiChallengeAiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.ai.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.challenge.ai.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.challenge.ai.post>[0]
      options?: Parameters<typeof client.api.challenge.ai.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeAiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.challenge.ai.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeAi<
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.ai.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.challenge.ai.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.challenge.ai.post>[0]
            options?: Parameters<typeof client.api.challenge.ai.post>[1]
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
  const mutationDefaults = getPostApiChallengeAiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiChallengeOpenMutationKey() {
  return ['api', '/api/challenge/open', 'POST'] as const
}

export function getPostApiChallengeOpenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.open.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.challenge.open.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.challenge.open.post>[0]
      options?: Parameters<typeof client.api.challenge.open.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.challenge.open.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.open.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.challenge.open.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.challenge.open.post>[0]
            options?: Parameters<typeof client.api.challenge.open.post>[1]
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
  const mutationDefaults = getPostApiChallengeOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiChallengeGameIdStartClocksMutationKey() {
  return ['api', '/api/challenge/{gameId}/start-clocks', 'POST'] as const
}

export function getPostApiChallengeGameIdStartClocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['start-clocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.challenge>['start-clocks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.challenge>['start-clocks']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.challenge>['start-clocks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChallengeGameIdStartClocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .challenge(toValue(params))
        ['start-clocks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChallengeGameIdStartClocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['start-clocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.challenge>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['start-clocks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.challenge>['start-clocks']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.challenge>['start-clocks']['post']>[1]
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
  const mutationDefaults = getPostApiChallengeGameIdStartClocksMutationOptions<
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

export function getApiBulkPairingQueryKey() {
  return ['api', '/api/bulk-pairing'] as const
}

export function getApiBulkPairingQueryOptions(
  options?: Parameters<(typeof client.api)['bulk-pairing']['get']>[0],
) {
  return {
    queryKey: getApiBulkPairingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['bulk-pairing'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBulkPairing<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBulkPairingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['bulk-pairing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBulkPairingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['bulk-pairing'].get({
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

export function getPostApiBulkPairingMutationKey() {
  return ['api', '/api/bulk-pairing', 'POST'] as const
}

export function getPostApiBulkPairingMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['bulk-pairing']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['bulk-pairing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['bulk-pairing']['post']>[0]
      options?: Parameters<(typeof client.api)['bulk-pairing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBulkPairingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['bulk-pairing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBulkPairing<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['bulk-pairing']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['bulk-pairing']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['bulk-pairing']['post']>[0]
            options?: Parameters<(typeof client.api)['bulk-pairing']['post']>[1]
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
  const mutationDefaults = getPostApiBulkPairingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiBulkPairingIdStartClocksMutationKey() {
  return ['api', '/api/bulk-pairing/{id}/start-clocks', 'POST'] as const
}

export function getPostApiBulkPairingIdStartClocksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBulkPairingIdStartClocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['bulk-pairing'](toValue(params))[
        'start-clocks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBulkPairingIdStartClocks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']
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
  const mutationDefaults = getPostApiBulkPairingIdStartClocksMutationOptions<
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

export function getApiBulkPairingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
) {
  return ['api', '/api/bulk-pairing/{id}', toValue(params)] as const
}

export function getApiBulkPairingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBulkPairingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['bulk-pairing'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBulkPairingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBulkPairingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBulkPairingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['bulk-pairing'](toValue(params)).get({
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

export function getDeleteApiBulkPairingIdMutationKey() {
  return ['api', '/api/bulk-pairing/{id}', 'DELETE'] as const
}

export function getDeleteApiBulkPairingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBulkPairingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['bulk-pairing'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiBulkPairingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiBulkPairingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBulkPairingIdGamesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk-pairing/{id}/games', toValue(params), keyArgs] as const
}

export function getApiBulkPairingIdGamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBulkPairingIdGamesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['bulk-pairing'](toValue(params)).games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBulkPairingIdGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['bulk-pairing']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBulkPairingIdGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBulkPairingIdGamesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['bulk-pairing'](toValue(params)).games.get({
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

export function getPostApiRoundGameIdAddTimeSecondsMutationKey() {
  return ['api', '/api/round/{gameId}/add-time/{seconds}', 'POST'] as const
}

export function getPostApiRoundGameIdAddTimeSecondsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.round>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.round>['add-time']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRoundGameIdAddTimeSecondsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .round(toValue(params))
        ['add-time'](toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRoundGameIdAddTimeSeconds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.round>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.round>['add-time']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']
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
  const mutationDefaults = getPostApiRoundGameIdAddTimeSecondsMutationOptions<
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

export function getPostApiTokenAdminChallengeMutationKey() {
  return ['api', '/api/token/admin-challenge', 'POST'] as const
}

export function getPostApiTokenAdminChallengeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.token)['admin-challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.token)['admin-challenge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.token)['admin-challenge']['post']>[0]
      options?: Parameters<(typeof client.api.token)['admin-challenge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTokenAdminChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.token['admin-challenge'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTokenAdminChallenge<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.token)['admin-challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.token)['admin-challenge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.token)['admin-challenge']['post']>[0]
            options?: Parameters<(typeof client.api.token)['admin-challenge']['post']>[1]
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
  const mutationDefaults = getPostApiTokenAdminChallengeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInboxUsernameMutationKey() {
  return ['inbox', '/inbox/{username}', 'POST'] as const
}

export function getPostInboxUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inbox>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inbox>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.inbox>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inbox>['post']>[0]
      options?: Parameters<ReturnType<typeof client.inbox>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbox(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inbox>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inbox>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inbox>['post']>[0]
            options?: Parameters<ReturnType<typeof client.inbox>['post']>[1]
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
  const mutationDefaults = getPostInboxUsernameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCloudEvalQueryKey(
  options: Parameters<(typeof client.api)['cloud-eval']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloud-eval', keyArgs] as const
}

export function getApiCloudEvalQueryOptions(
  options: Parameters<(typeof client.api)['cloud-eval']['get']>[0],
) {
  return {
    queryKey: getApiCloudEvalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['cloud-eval'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCloudEval<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCloudEvalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['cloud-eval']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCloudEvalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['cloud-eval'].get({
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

export function getApiExternalEngineQueryKey() {
  return ['api', '/api/external-engine'] as const
}

export function getApiExternalEngineQueryOptions(
  options?: Parameters<(typeof client.api)['external-engine']['get']>[0],
) {
  return {
    queryKey: getApiExternalEngineQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['external-engine'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiExternalEngine<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExternalEngineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['external-engine']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiExternalEngineQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['external-engine'].get({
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

export function getPostApiExternalEngineMutationKey() {
  return ['api', '/api/external-engine', 'POST'] as const
}

export function getPostApiExternalEngineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['external-engine']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['external-engine']['post']>[0]
      options?: Parameters<(typeof client.api)['external-engine']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalEngineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['external-engine'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalEngine<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['external-engine']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['external-engine']['post']>[0]
            options?: Parameters<(typeof client.api)['external-engine']['post']>[1]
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
  const mutationDefaults = getPostApiExternalEngineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiExternalEngineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>,
) {
  return ['api', '/api/external-engine/{id}', toValue(params)] as const
}

export function getApiExternalEngineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiExternalEngineIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['external-engine'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiExternalEngineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExternalEngineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiExternalEngineIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['external-engine'](toValue(params)).get({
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

export function getPutApiExternalEngineIdMutationKey() {
  return ['api', '/api/external-engine/{id}', 'PUT'] as const
}

export function getPutApiExternalEngineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['external-engine']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiExternalEngineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['external-engine'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiExternalEngineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['external-engine']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['put']>[1]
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
  const mutationDefaults = getPutApiExternalEngineIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiExternalEngineIdMutationKey() {
  return ['api', '/api/external-engine/{id}', 'DELETE'] as const
}

export function getDeleteApiExternalEngineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['external-engine']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiExternalEngineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['external-engine'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiExternalEngineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['external-engine']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiExternalEngineIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiExternalEngineIdAnalyseMutationKey() {
  return ['api', '/api/external-engine/{id}/analyse', 'POST'] as const
}

export function getPostApiExternalEngineIdAnalyseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalEngineIdAnalyseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['external-engine'](toValue(params)).analyse.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalEngineIdAnalyse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api)['external-engine']>['analyse']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['external-engine']>['analyse']['post']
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
  const mutationDefaults = getPostApiExternalEngineIdAnalyseMutationOptions<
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

export function getPostApiExternalEngineWorkMutationKey() {
  return ['api', '/api/external-engine/work', 'POST'] as const
}

export function getPostApiExternalEngineWorkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['work']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['external-engine']['work']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['external-engine']['work']['post']>[0]
      options?: Parameters<(typeof client.api)['external-engine']['work']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalEngineWorkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['external-engine'].work.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalEngineWork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['work']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['external-engine']['work']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['external-engine']['work']['post']>[0]
            options?: Parameters<(typeof client.api)['external-engine']['work']['post']>[1]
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
  const mutationDefaults = getPostApiExternalEngineWorkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiExternalEngineWorkIdMutationKey() {
  return ['api', '/api/external-engine/work/{id}', 'POST'] as const
}

export function getPostApiExternalEngineWorkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['external-engine']['work']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']['work']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']['work']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['external-engine']['work']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['external-engine']['work']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiExternalEngineWorkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['external-engine']
        .work(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiExternalEngineWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['external-engine']['work']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['external-engine']['work']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']['work']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['external-engine']['work']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['external-engine']['work']>['post']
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
  const mutationDefaults = getPostApiExternalEngineWorkIdMutationOptions<TError, TOnMutateResult>(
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

export function getOauthQueryKey(options: Parameters<typeof client.oauth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth', keyArgs] as const
}

export function getOauthQueryOptions(options: Parameters<typeof client.oauth.get>[0]) {
  return {
    queryKey: getOauthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
          ReturnType<typeof getOauthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.get({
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

export function getPostApiTokenMutationKey() {
  return ['api', '/api/token', 'POST'] as const
}

export function getPostApiTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.token.post>[0]
      options?: Parameters<typeof client.api.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.token.post>[0]
            options?: Parameters<typeof client.api.token.post>[1]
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
  const mutationDefaults = getPostApiTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTokenMutationKey() {
  return ['api', '/api/token', 'DELETE'] as const
}

export function getDeleteApiTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.token.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.token.delete>[0]
      options?: Parameters<typeof client.api.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.token.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.token.delete>[0]
            options?: Parameters<typeof client.api.token.delete>[1]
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
  const mutationDefaults = getDeleteApiTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTokenTestMutationKey() {
  return ['api', '/api/token/test', 'POST'] as const
}

export function getPostApiTokenTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.token.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.token.test.post>[0]
      options?: Parameters<typeof client.api.token.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTokenTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.token.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTokenTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.token.test.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.token.test.post>[0]
            options?: Parameters<typeof client.api.token.test.post>[1]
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
  const mutationDefaults = getPostApiTokenTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMastersQueryKey(options?: Parameters<typeof client.masters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masters', '/masters', keyArgs] as const
}

export function getMastersQueryOptions(options?: Parameters<typeof client.masters.get>[0]) {
  return {
    queryKey: getMastersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasters<
  TData = Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
          ReturnType<typeof getMastersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMastersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masters.get({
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

export function getLichessQueryKey(options?: Parameters<typeof client.lichess.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lichess', '/lichess', keyArgs] as const
}

export function getLichessQueryOptions(options?: Parameters<typeof client.lichess.get>[0]) {
  return {
    queryKey: getLichessQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lichess.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLichess<
  TData = Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lichess.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
          ReturnType<typeof getLichessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lichess.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLichessQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lichess.get({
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

export function getPlayerQueryKey(options: Parameters<typeof client.player.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player', keyArgs] as const
}

export function getPlayerQueryOptions(options: Parameters<typeof client.player.get>[0]) {
  return {
    queryKey: getPlayerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.player.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayer<
  TData = Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.player.get({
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

export function getMastersPgnGameIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masters.pgn>[0]>,
) {
  return ['masters', '/masters/pgn/{gameId}', toValue(params)] as const
}

export function getMastersPgnGameIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masters.pgn>[0]>,
  options?: Parameters<ReturnType<typeof client.masters.pgn>['get']>[0],
) {
  return {
    queryKey: computed(() => getMastersPgnGameIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masters
        .pgn(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMastersPgnGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.masters.pgn>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMastersPgnGameIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masters.pgn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMastersPgnGameIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masters
          .pgn(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStandardQueryKey(options: Parameters<typeof client.standard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standard', '/standard', keyArgs] as const
}

export function getStandardQueryOptions(options: Parameters<typeof client.standard.get>[0]) {
  return {
    queryKey: getStandardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.standard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStandard<
  TData = Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.standard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
          ReturnType<typeof getStandardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.standard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStandardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.standard.get({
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

export function getAtomicQueryKey(options: Parameters<typeof client.atomic.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['atomic', '/atomic', keyArgs] as const
}

export function getAtomicQueryOptions(options: Parameters<typeof client.atomic.get>[0]) {
  return {
    queryKey: getAtomicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.atomic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAtomic<
  TData = Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atomic.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
          ReturnType<typeof getAtomicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.atomic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAtomicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.atomic.get({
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

export function getAntichessQueryKey(options: Parameters<typeof client.antichess.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['antichess', '/antichess', keyArgs] as const
}

export function getAntichessQueryOptions(options: Parameters<typeof client.antichess.get>[0]) {
  return {
    queryKey: getAntichessQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.antichess.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAntichess<
  TData = Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.antichess.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
          ReturnType<typeof getAntichessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.antichess.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAntichessQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.antichess.get({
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
