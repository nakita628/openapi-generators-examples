import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getApiUsersStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.status.get>>['error'], null>,
>(options: Parameters<typeof client.api.users.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersStatusQueryKey>
  >({
    queryKey: getApiUsersStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsersStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.users.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiUsersStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPlayerQueryKey() {
  return ['api', '/api/player'] as const
}

export function getApiPlayerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.player.get>>['error'], null>,
>(options?: Parameters<typeof client.api.player.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPlayerQueryKey>
  >({
    queryKey: getApiPlayerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.player.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPlayer<
  TData = Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.player.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.player.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPlayerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.player.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPlayerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPlayerTopNbPerfTypeQueryKey(
  params: Parameters<typeof client.api.player.top>[0],
  params2: Parameters<ReturnType<typeof client.api.player.top>>[0],
) {
  return ['api', '/api/player/top/{nb}/{perfType}', params, params2] as const
}

export function getApiPlayerTopNbPerfTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.player.top>[0],
  params2: Parameters<ReturnType<typeof client.api.player.top>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.player.top>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPlayerTopNbPerfTypeQueryKey>
  >({
    queryKey: getApiPlayerTopNbPerfTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.player
        .top(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPlayerTopNbPerfType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.player.top>[0],
  params2: () => Parameters<ReturnType<typeof client.api.player.top>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.player.top>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPlayerTopNbPerfTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.player.top>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPlayerTopNbPerfTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiUserUsernameQueryKey(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}', params, keyArgs] as const
}

export function getApiUserUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameQueryKey>
  >({
    queryKey: getApiUserUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiUserUsernameRatingHistoryQueryKey(
  params: Parameters<typeof client.api.user>[0],
) {
  return ['api', '/api/user/{username}/rating-history', params] as const
}

export function getApiUserUsernameRatingHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['rating-history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameRatingHistoryQueryKey>
  >({
    queryKey: getApiUserUsernameRatingHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        ['rating-history'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernameRatingHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['rating-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameRatingHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['rating-history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernameRatingHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiUserUsernamePerfPerfQueryKey(
  params: Parameters<typeof client.api.user>[0],
  params2: Parameters<ReturnType<typeof client.api.user>['perf']>[0],
) {
  return ['api', '/api/user/{username}/perf/{perf}', params, params2] as const
}

export function getApiUserUsernamePerfPerfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  params2: Parameters<ReturnType<typeof client.api.user>['perf']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernamePerfPerfQueryKey>
  >({
    queryKey: getApiUserUsernamePerfPerfQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .perf(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernamePerfPerf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user>[0],
  params2: () => Parameters<ReturnType<typeof client.api.user>['perf']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernamePerfPerfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.user>['perf']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernamePerfPerfQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiUserUsernameActivityQueryKey(params: Parameters<typeof client.api.user>[0]) {
  return ['api', '/api/user/{username}/activity', params] as const
}

export function getApiUserUsernameActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['activity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameActivityQueryKey>
  >({
    queryKey: getApiUserUsernameActivityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernameActivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameActivityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['activity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernameActivityQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPuzzleDailyQueryKey() {
  return ['api', '/api/puzzle/daily'] as const
}

export function getApiPuzzleDailyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>['error'], null>,
>(options?: Parameters<typeof client.api.puzzle.daily.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleDailyQueryKey>
  >({
    queryKey: getApiPuzzleDailyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.puzzle.daily.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleDaily<
  TData = Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.puzzle.daily.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleDailyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.puzzle.daily.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPuzzleDailyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPuzzleIdQueryKey(params: Parameters<typeof client.api.puzzle>[0]) {
  return ['api', '/api/puzzle/{id}', params] as const
}

export function getApiPuzzleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.puzzle>[0],
  options?: Parameters<ReturnType<typeof client.api.puzzle>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleIdQueryKey>
  >({
    queryKey: getApiPuzzleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .puzzle(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.puzzle>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.puzzle>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPuzzleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiPuzzleNextQueryKey(
  options?: Parameters<typeof client.api.puzzle.next.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/puzzle/next', keyArgs] as const
}

export function getApiPuzzleNextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.next.get>>['error'], null>,
>(options?: Parameters<typeof client.api.puzzle.next.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleNextQueryKey>
  >({
    queryKey: getApiPuzzleNextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.puzzle.next.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleNext<
  TData = Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.next.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.puzzle.next.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleNextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.puzzle.next.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPuzzleNextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPuzzleBatchAngleQueryKey(
  params: Parameters<typeof client.api.puzzle.batch>[0],
  options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/puzzle/batch/{angle}', params, keyArgs] as const
}

export function getApiPuzzleBatchAngleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.puzzle.batch>[0],
  options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleBatchAngleQueryKey>
  >({
    queryKey: getApiPuzzleBatchAngleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.puzzle
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleBatchAngle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.puzzle.batch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleBatchAngleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.puzzle.batch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPuzzleBatchAngleQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.puzzle.batch>[0]) {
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
      const { data, error } = await client.api.puzzle.batch(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPuzzleBatchAngle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.batch>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.puzzle.batch>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPuzzleBatchAngleMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPuzzleActivityQueryKey(
  options?: Parameters<typeof client.api.puzzle.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/puzzle/activity', keyArgs] as const
}

export function getApiPuzzleActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.puzzle.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.api.puzzle.activity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.puzzle.activity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleActivityQueryKey>
  >({
    queryKey: getApiPuzzleActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.puzzle.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.puzzle.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.puzzle.activity.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.puzzle.activity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleActivityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.puzzle.activity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPuzzleActivityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPuzzleReplayDaysThemeQueryKey(
  params: Parameters<typeof client.api.puzzle.replay>[0],
  params2: Parameters<ReturnType<typeof client.api.puzzle.replay>>[0],
) {
  return ['api', '/api/puzzle/replay/{days}/{theme}', params, params2] as const
}

export function getApiPuzzleReplayDaysThemeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.puzzle.replay>[0],
  params2: Parameters<ReturnType<typeof client.api.puzzle.replay>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleReplayDaysThemeQueryKey>
  >({
    queryKey: getApiPuzzleReplayDaysThemeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.puzzle
        .replay(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleReplayDaysTheme<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.puzzle.replay>[0],
  params2: () => Parameters<ReturnType<typeof client.api.puzzle.replay>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleReplayDaysThemeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.puzzle.replay>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPuzzleReplayDaysThemeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPuzzleDashboardDaysQueryKey(
  params: Parameters<typeof client.api.puzzle.dashboard>[0],
) {
  return ['api', '/api/puzzle/dashboard/{days}', params] as const
}

export function getApiPuzzleDashboardDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.puzzle.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.puzzle.dashboard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPuzzleDashboardDaysQueryKey>
  >({
    queryKey: getApiPuzzleDashboardDaysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.puzzle
        .dashboard(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPuzzleDashboardDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.puzzle.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.puzzle.dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPuzzleDashboardDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.puzzle.dashboard>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPuzzleDashboardDaysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiStormDashboardUsernameQueryKey(
  params: Parameters<typeof client.api.storm.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.storm.dashboard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/storm/dashboard/{username}', params, keyArgs] as const
}

export function getApiStormDashboardUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.storm.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.storm.dashboard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStormDashboardUsernameQueryKey>
  >({
    queryKey: getApiStormDashboardUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storm
        .dashboard(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStormDashboardUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.storm.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.storm.dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStormDashboardUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.storm.dashboard>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiStormDashboardUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiRacer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.racer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.racer.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.racer.post>[0]
            options?: Parameters<typeof client.api.racer.post>[1]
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
    const mutationDefaults = getPostApiRacerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRacerIdQueryKey(params: Parameters<typeof client.api.racer>[0]) {
  return ['api', '/api/racer/{id}', params] as const
}

export function getApiRacerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.racer>[0],
  options?: Parameters<ReturnType<typeof client.api.racer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRacerIdQueryKey>
  >({
    queryKey: getApiRacerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .racer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiRacerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.racer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.racer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRacerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.racer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRacerIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.users.post>[0]
            options?: Parameters<typeof client.api.users.post>[1]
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
    const mutationDefaults = getPostApiUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAccountQueryKey() {
  return ['api', '/api/account'] as const
}

export function getApiAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.get>>['error'], null>,
>(options?: Parameters<typeof client.api.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountQueryKey>
  >({
    queryKey: getApiAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAccount<
  TData = Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAccountEmailQueryKey() {
  return ['api', '/api/account/email'] as const
}

export function getApiAccountEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.email.get>>['error'], null>,
>(options?: Parameters<typeof client.api.account.email.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.account.email.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountEmailQueryKey>
  >({
    queryKey: getApiAccountEmailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.account.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAccountEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.email.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account.email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAccountEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.email.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAccountEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAccountPreferencesQueryKey() {
  return ['api', '/api/account/preferences'] as const
}

export function getApiAccountPreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.preferences.get>>['error'], null>,
>(options?: Parameters<typeof client.api.account.preferences.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.account.preferences.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountPreferencesQueryKey>
  >({
    queryKey: getApiAccountPreferencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.account.preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAccountPreferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.preferences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account.preferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAccountPreferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.preferences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAccountPreferencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAccountKidQueryKey() {
  return ['api', '/api/account/kid'] as const
}

export function getApiAccountKidQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.kid.get>>['error'], null>,
>(options?: Parameters<typeof client.api.account.kid.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountKidQueryKey>
  >({
    queryKey: getApiAccountKidQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.account.kid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAccountKid<
  TData = Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.kid.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.account.kid.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAccountKidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.kid.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAccountKidQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiAccountKid<
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.kid.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.account.kid.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.account.kid.post>[0]
            options: Parameters<typeof client.api.account.kid.post>[1]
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
    const mutationDefaults = getPostApiAccountKidMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGameExportGameIdQueryKey(
  params: Parameters<typeof client.game.export>[0],
  options?: Parameters<ReturnType<typeof client.game.export>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['game', '/game/export/{gameId}', params, keyArgs] as const
}

export function getGameExportGameIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.game.export>[0],
  options?: Parameters<ReturnType<typeof client.game.export>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGameExportGameIdQueryKey>
  >({
    queryKey: getGameExportGameIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.game
        .export(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGameExportGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.game.export>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.game.export>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGameExportGameIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.game.export>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGameExportGameIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiGameGameIdChatQueryKey(params: Parameters<typeof client.api.game>[0]) {
  return ['api', '/api/game/{gameId}/chat', params] as const
}

export function getApiGameGameIdChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.game>[0],
  options?: Parameters<ReturnType<typeof client.api.game>['chat']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGameGameIdChatQueryKey>
  >({
    queryKey: getApiGameGameIdChatQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .game(params)
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGameGameIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.game>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.game>['chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGameGameIdChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.game>['chat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGameGameIdChatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiUserUsernameCurrentGameQueryKey(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['current-game']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}/current-game', params, keyArgs] as const
}

export function getApiUserUsernameCurrentGameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['current-game']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameCurrentGameQueryKey>
  >({
    queryKey: getApiUserUsernameCurrentGameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        ['current-game'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernameCurrentGame<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['current-game']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameCurrentGameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['current-game']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernameCurrentGameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiGamesUserUsernameQueryKey(
  params: Parameters<typeof client.api.games.user>[0],
  options?: Parameters<ReturnType<typeof client.api.games.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/games/user/{username}', params, keyArgs] as const
}

export function getApiGamesUserUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.games.user>[0],
  options?: Parameters<ReturnType<typeof client.api.games.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGamesUserUsernameQueryKey>
  >({
    queryKey: getApiGamesUserUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.games
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGamesUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.games.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.games.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGamesUserUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.games.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGamesUserUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiGamesExportIds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.games.export._ids.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiGamesExportIdsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiStreamGamesByUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.stream)['games-by-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiStreamGamesByUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.stream.games>[0]) {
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
      const { data, error } = await client.api.stream.games(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStreamGamesStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.stream.games>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiStreamGamesStreamIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.stream.games>[0]) {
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
      const { data, error } = await client.api.stream.games(params).add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStreamGamesStreamIdAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.games>['add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.stream.games>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiStreamGamesStreamIdAddMutationOptions<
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

export function getApiAccountPlayingQueryKey(
  options?: Parameters<typeof client.api.account.playing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/account/playing', keyArgs] as const
}

export function getApiAccountPlayingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.playing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.playing.get>>['error'], null>,
>(options?: Parameters<typeof client.api.account.playing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.account.playing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAccountPlayingQueryKey>
  >({
    queryKey: getApiAccountPlayingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.account.playing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAccountPlaying<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.account.playing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.account.playing.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.account.playing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAccountPlayingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.account.playing.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAccountPlayingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiStreamGameIdQueryKey(params: Parameters<typeof client.api.stream.game>[0]) {
  return ['api', '/api/stream/game/{id}', params] as const
}

export function getApiStreamGameIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.stream.game>[0],
  options?: Parameters<ReturnType<typeof client.api.stream.game>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStreamGameIdQueryKey>
  >({
    queryKey: getApiStreamGameIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.stream
        .game(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStreamGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.stream.game>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.stream.game>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStreamGameIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.stream.game>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiStreamGameIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.import.post>[0]
            options?: Parameters<typeof client.api.import.post>[1]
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
    const mutationDefaults = getPostApiImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGamesExportImportsQueryKey() {
  return ['api', '/api/games/export/imports'] as const
}

export function getApiGamesExportImportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.games.export.imports.get>>['error'], null>,
>(options?: Parameters<typeof client.api.games.export.imports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGamesExportImportsQueryKey>
  >({
    queryKey: getApiGamesExportImportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.games.export.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGamesExportImports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.games.export.imports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.games.export.imports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGamesExportImportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.games.export.imports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGamesExportImportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiGamesExportBookmarksQueryKey(
  options?: Parameters<typeof client.api.games.export.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/games/export/bookmarks', keyArgs] as const
}

export function getApiGamesExportBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.games.export.bookmarks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGamesExportBookmarksQueryKey>
  >({
    queryKey: getApiGamesExportBookmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.games.export.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGamesExportBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.games.export.bookmarks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGamesExportBookmarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.games.export.bookmarks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGamesExportBookmarksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBookmarkGameIdMutationKey() {
  return ['bookmark', '/bookmark/{gameId}', 'POST'] as const
}

export function getPostBookmarkGameIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmark>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bookmark>[0]) {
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
      const { data, error } = await client.bookmark(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBookmarkGameId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookmark>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookmark>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookmarkGameIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiVersionQueryKey() {
  return ['api', '/api/version'] as const
}

export function getApiVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(options?: Parameters<typeof client.api.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVersionQueryKey>
  >({
    queryKey: getApiVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiVersion<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTvChannelsQueryKey() {
  return ['api', '/api/tv/channels'] as const
}

export function getApiTvChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tv.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tv.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTvChannelsQueryKey>
  >({
    queryKey: getApiTvChannelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tv.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTvChannels<
  TData = Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tv.channels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tv.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTvChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tv.channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTvChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTvFeedQueryKey() {
  return ['api', '/api/tv/feed'] as const
}

export function getApiTvFeedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tv.feed.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tv.feed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTvFeedQueryKey>
  >({
    queryKey: getApiTvFeedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tv.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTvFeed<
  TData = Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tv.feed.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tv.feed.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTvFeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tv.feed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTvFeedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTvChannelFeedQueryKey(params: Parameters<typeof client.api.tv>[0]) {
  return ['api', '/api/tv/{channel}/feed', params] as const
}

export function getApiTvChannelFeedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tv>[0],
  options?: Parameters<ReturnType<typeof client.api.tv>['feed']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTvChannelFeedQueryKey>
  >({
    queryKey: getApiTvChannelFeedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tv(params)
        .feed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTvChannelFeed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tv>['feed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTvChannelFeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tv>['feed']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTvChannelFeedQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTvChannelQueryKey(
  params: Parameters<typeof client.api.tv>[0],
  options?: Parameters<ReturnType<typeof client.api.tv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tv/{channel}', params, keyArgs] as const
}

export function getApiTvChannelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tv>[0],
  options?: Parameters<ReturnType<typeof client.api.tv>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTvChannelQueryKey>
  >({
    queryKey: getApiTvChannelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tv(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTvChannel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.tv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTvChannelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tv>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTvChannelQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTournamentQueryKey() {
  return ['api', '/api/tournament'] as const
}

export function getApiTournamentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tournament.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tournament.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTournamentQueryKey>
  >({
    queryKey: getApiTournamentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tournament.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTournament<
  TData = Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tournament.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tournament.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTournamentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tournament.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTournamentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTournament<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tournament.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.tournament.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.tournament.post>[0]
            options?: Parameters<typeof client.api.tournament.post>[1]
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
    const mutationDefaults = getPostApiTournamentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTournamentIdQueryKey(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tournament/{id}', params, keyArgs] as const
}

export function getApiTournamentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTournamentIdQueryKey>
  >({
    queryKey: getApiTournamentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tournament(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTournamentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTournamentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTournamentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.tournament>[0]) {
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
      const { data, error } = await client.api.tournament(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTournamentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTournamentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.tournament>[0]) {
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
      const { data, error } = await client.api.tournament(params).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTournamentIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTournamentIdJoinMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.tournament>[0]) {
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
      const { data, error } = await client.api.tournament(params).withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTournamentIdWithdraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTournamentIdWithdrawMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.tournament>[0]) {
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
      const { data, error } = await client.api.tournament(params).terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTournamentIdTerminate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTournamentIdTerminateMutationOptions<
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

export function getPostApiTournamentTeamBattleIdMutationKey() {
  return ['api', '/api/tournament/team-battle/{id}', 'POST'] as const
}

export function getPostApiTournamentTeamBattleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.tournament)['team-battle']>[0]) {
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
      const { data, error } = await client.api.tournament['team-battle'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTournamentTeamBattleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.tournament)['team-battle']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.tournament)['team-battle']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTournamentTeamBattleIdMutationOptions<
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

export function getApiTournamentIdGamesQueryKey(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tournament/{id}/games', params, keyArgs] as const
}

export function getApiTournamentIdGamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['games']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTournamentIdGamesQueryKey>
  >({
    queryKey: getApiTournamentIdGamesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tournament(params)
        .games.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTournamentIdGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTournamentIdGamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['games']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTournamentIdGamesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiTournamentIdResultsQueryKey(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tournament/{id}/results', params, keyArgs] as const
}

export function getApiTournamentIdResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTournamentIdResultsQueryKey>
  >({
    queryKey: getApiTournamentIdResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tournament(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTournamentIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTournamentIdResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['results']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTournamentIdResultsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiTournamentIdTeamsQueryKey(
  params: Parameters<typeof client.api.tournament>[0],
) {
  return ['api', '/api/tournament/{id}/teams', params] as const
}

export function getApiTournamentIdTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tournament>[0],
  options?: Parameters<ReturnType<typeof client.api.tournament>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTournamentIdTeamsQueryKey>
  >({
    queryKey: getApiTournamentIdTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tournament(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTournamentIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.tournament>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tournament>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTournamentIdTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tournament>['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTournamentIdTeamsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiUserUsernameTournamentCreatedQueryKey(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['created']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}/tournament/created', params, keyArgs] as const
}

export function getApiUserUsernameTournamentCreatedQueryOptions<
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
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['created']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['created']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameTournamentCreatedQueryKey>
  >({
    queryKey: getApiUserUsernameTournamentCreatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .tournament.created.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernameTournamentCreated<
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
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['created']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameTournamentCreatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['tournament']['created']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernameTournamentCreatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiUserUsernameTournamentPlayedQueryKey(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['played']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/{username}/tournament/played', params, keyArgs] as const
}

export function getApiUserUsernameTournamentPlayedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['tournament']['played']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameTournamentPlayedQueryKey>
  >({
    queryKey: getApiUserUsernameTournamentPlayedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .tournament.played.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernameTournamentPlayed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['tournament']['played']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameTournamentPlayedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['tournament']['played']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernameTournamentPlayedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.swiss.new>[0]) {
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
      const { data, error } = await client.api.swiss.new(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSwissNewTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss.new>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.swiss.new>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSwissNewTeamIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSwissIdQueryKey(params: Parameters<typeof client.api.swiss>[0]) {
  return ['api', '/api/swiss/{id}', params] as const
}

export function getApiSwissIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.swiss>[0],
  options?: Parameters<ReturnType<typeof client.api.swiss>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSwissIdQueryKey>
  >({
    queryKey: getApiSwissIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .swiss(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSwissId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSwissIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.swiss>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSwissIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.swiss>[0]) {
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
      const { data, error } = await client.api.swiss(params).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSwissIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSwissIdEditMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.swiss>[0]) {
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
        .swiss(params)
        ['schedule-next-round'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSwissIdScheduleNextRound<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.swiss>['schedule-next-round']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSwissIdScheduleNextRoundMutationOptions<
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

export function getPostApiSwissIdJoinMutationKey() {
  return ['api', '/api/swiss/{id}/join', 'POST'] as const
}

export function getPostApiSwissIdJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.swiss>[0]) {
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
      const { data, error } = await client.api.swiss(params).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSwissIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSwissIdJoinMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.swiss>[0]) {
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
      const { data, error } = await client.api.swiss(params).withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSwissIdWithdraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSwissIdWithdrawMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.swiss>[0]) {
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
      const { data, error } = await client.api.swiss(params).terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSwissIdTerminate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSwissIdTerminateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSwissIdGamesQueryKey(
  params: Parameters<typeof client.api.swiss>[0],
  options?: Parameters<ReturnType<typeof client.api.swiss>['games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/swiss/{id}/games', params, keyArgs] as const
}

export function getApiSwissIdGamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.swiss>[0],
  options?: Parameters<ReturnType<typeof client.api.swiss>['games']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSwissIdGamesQueryKey>
  >({
    queryKey: getApiSwissIdGamesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .swiss(params)
        .games.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSwissIdGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSwissIdGamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.swiss>['games']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSwissIdGamesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiSwissIdResultsQueryKey(
  params: Parameters<typeof client.api.swiss>[0],
  options?: Parameters<ReturnType<typeof client.api.swiss>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/swiss/{id}/results', params, keyArgs] as const
}

export function getApiSwissIdResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.swiss>[0],
  options?: Parameters<ReturnType<typeof client.api.swiss>['results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSwissIdResultsQueryKey>
  >({
    queryKey: getApiSwissIdResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .swiss(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSwissIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.swiss>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.swiss>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSwissIdResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.swiss>['results']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSwissIdResultsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamTeamIdSwissQueryKey(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['swiss']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/swiss', params, keyArgs] as const
}

export function getApiTeamTeamIdSwissQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['swiss']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamTeamIdSwissQueryKey>
  >({
    queryKey: getApiTeamTeamIdSwissQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .team(params)
        .swiss.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamTeamIdSwiss<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.team>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['swiss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamTeamIdSwissQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['swiss']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTeamTeamIdSwissQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiStudy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.study.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.study.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.study.post>[0]
            options?: Parameters<typeof client.api.study.post>[1]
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
    const mutationDefaults = getPostApiStudyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.study>[0]) {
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
      const { data, error } = await client.api.study(params)['import-pgn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStudyStudyIdImportPgn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study>['import-pgn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.study>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiStudyStudyIdImportPgnMutationOptions<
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
  params: Parameters<typeof client.api.study>[0],
  params2: Parameters<ReturnType<typeof client.api.study>>[0],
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
      const { data, error } = await client.api.study(params)(params2).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStudyStudyIdChapterIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.study>[0],
  params2: () => Parameters<ReturnType<typeof client.api.study>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiStudyStudyIdChapterIdTagsMutationOptions<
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
  params: Parameters<typeof client.api.study>[0],
  params2: Parameters<ReturnType<typeof client.api.study>>[0],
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
      const { data, error } = await client.api.study(params)(params2).moves.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStudyStudyIdChapterIdMoves<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['moves']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.study>[0],
  params2: () => Parameters<ReturnType<typeof client.api.study>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiStudyStudyIdChapterIdMovesMutationOptions<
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

export function getApiStudyByUsernameExportPgnQueryKey(
  params: Parameters<typeof client.api.study.by>[0],
  options?: Parameters<ReturnType<typeof client.api.study.by>['export.pgn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/study/by/{username}/export.pgn', params, keyArgs] as const
}

export function getApiStudyByUsernameExportPgnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.study.by>[0],
  options?: Parameters<ReturnType<typeof client.api.study.by>['export.pgn']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStudyByUsernameExportPgnQueryKey>
  >({
    queryKey: getApiStudyByUsernameExportPgnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.study
        .by(params)
        ['export.pgn'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStudyByUsernameExportPgn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.study.by>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study.by>['export.pgn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStudyByUsernameExportPgnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.study.by>['export.pgn']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiStudyByUsernameExportPgnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiStudyByUsernameQueryKey(
  params: Parameters<typeof client.api.study.by>[0],
  options?: Parameters<ReturnType<typeof client.api.study.by>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/study/by/{username}', params, keyArgs] as const
}

export function getApiStudyByUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.study.by>[0],
  options?: Parameters<ReturnType<typeof client.api.study.by>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStudyByUsernameQueryKey>
  >({
    queryKey: getApiStudyByUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.study
        .by(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStudyByUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.study.by>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.study.by>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStudyByUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.study.by>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiStudyByUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.study>[0],
  params2: Parameters<ReturnType<typeof client.api.study>>[0],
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
      const { data, error } = await client.api.study(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiStudyStudyIdChapterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.study>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.study>[0],
  params2: () => Parameters<ReturnType<typeof client.api.study>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiStudyStudyIdChapterIdMutationOptions<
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

export function getApiBroadcastQueryKey(options?: Parameters<typeof client.api.broadcast.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast', keyArgs] as const
}

export function getApiBroadcastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.get>>['error'], null>,
>(options?: Parameters<typeof client.api.broadcast.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBroadcastQueryKey>
  >({
    queryKey: getApiBroadcastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.broadcast.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcast<
  TData = Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.broadcast.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiBroadcastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.broadcast.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBroadcastQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiBroadcastTopQueryKey(
  options?: Parameters<typeof client.api.broadcast.top.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/top', keyArgs] as const
}

export function getApiBroadcastTopQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.broadcast.top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.top.get>>['error'], null>,
>(options?: Parameters<typeof client.api.broadcast.top.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.broadcast.top.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBroadcastTopQueryKey>
  >({
    queryKey: getApiBroadcastTopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.broadcast.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcastTop<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.broadcast.top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.top.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.broadcast.top.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBroadcastTopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.broadcast.top.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBroadcastTopQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiBroadcastByUsernameQueryKey(
  params: Parameters<typeof client.api.broadcast.by>[0],
  options?: Parameters<ReturnType<typeof client.api.broadcast.by>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/by/{username}', params, keyArgs] as const
}

export function getApiBroadcastByUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.broadcast.by>[0],
  options?: Parameters<ReturnType<typeof client.api.broadcast.by>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBroadcastByUsernameQueryKey>
  >({
    queryKey: getApiBroadcastByUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.broadcast
        .by(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcastByUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.broadcast.by>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast.by>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBroadcastByUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.broadcast.by>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBroadcastByUsernameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiBroadcastSearchQueryKey(
  options?: Parameters<typeof client.api.broadcast.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/search', keyArgs] as const
}

export function getApiBroadcastSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.broadcast.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.broadcast.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.broadcast.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBroadcastSearchQueryKey>
  >({
    queryKey: getApiBroadcastSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.broadcast.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcastSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.broadcast.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.broadcast.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.broadcast.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBroadcastSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.broadcast.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBroadcastSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBroadcastNew<
  TError = Exclude<Awaited<ReturnType<typeof client.broadcast.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.broadcast.new.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.broadcast.new.post>[0]
            options?: Parameters<typeof client.broadcast.new.post>[1]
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
    const mutationDefaults = getPostBroadcastNewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBroadcastBroadcastTournamentIdQueryKey(
  params: Parameters<typeof client.api.broadcast>[0],
) {
  return ['api', '/api/broadcast/{broadcastTournamentId}', params] as const
}

export function getApiBroadcastBroadcastTournamentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.broadcast>[0],
  options?: Parameters<ReturnType<typeof client.api.broadcast>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBroadcastBroadcastTournamentIdQueryKey>
  >({
    queryKey: getApiBroadcastBroadcastTournamentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .broadcast(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcastBroadcastTournamentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.broadcast>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.broadcast>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBroadcastBroadcastTournamentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.broadcast>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBroadcastBroadcastTournamentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBroadcastBroadcastTournamentIdPlayersQueryKey(
  params: Parameters<typeof client.broadcast>[0],
) {
  return ['broadcast', '/broadcast/{broadcastTournamentId}/players', params] as const
}

export function getBroadcastBroadcastTournamentIdPlayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcast>[0],
  options?: Parameters<ReturnType<typeof client.broadcast>['players']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastBroadcastTournamentIdPlayersQueryKey>
  >({
    queryKey: getBroadcastBroadcastTournamentIdPlayersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .broadcast(params)
        .players.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBroadcastBroadcastTournamentIdPlayers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.broadcast>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['players']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBroadcastBroadcastTournamentIdPlayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcast>['players']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBroadcastBroadcastTournamentIdPlayersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey(
  params: Parameters<typeof client.broadcast>[0],
  params2: Parameters<ReturnType<typeof client.broadcast>['players']>[0],
) {
  return [
    'broadcast',
    '/broadcast/{broadcastTournamentId}/players/{playerId}',
    params,
    params2,
  ] as const
}

export function getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcast>[0],
  params2: Parameters<ReturnType<typeof client.broadcast>['players']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey>
  >({
    queryKey: getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .broadcast(params)
        .players(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBroadcastBroadcastTournamentIdPlayersPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.broadcast>[0],
  params2: () => Parameters<ReturnType<typeof client.broadcast>['players']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.broadcast>['players']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBroadcastBroadcastTournamentIdPlayersPlayerIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey(
  params: Parameters<typeof client.broadcast>[0],
) {
  return ['broadcast', '/broadcast/{broadcastTournamentId}/teams/standings', params] as const
}

export function getBroadcastBroadcastTournamentIdTeamsStandingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.broadcast>[0],
  options?: Parameters<ReturnType<typeof client.broadcast>['teams']['standings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey>
  >({
    queryKey: getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .broadcast(params)
        .teams.standings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBroadcastBroadcastTournamentIdTeamsStandings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.broadcast>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.broadcast>['teams']['standings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBroadcastBroadcastTournamentIdTeamsStandingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.broadcast>['teams']['standings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBroadcastBroadcastTournamentIdTeamsStandingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.broadcast>[0]) {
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
      const { data, error } = await client.broadcast(params).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBroadcastBroadcastTournamentIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.broadcast>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBroadcastBroadcastTournamentIdEditMutationOptions<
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

export function getPostBroadcastBroadcastTournamentIdNewMutationKey() {
  return ['broadcast', '/broadcast/{broadcastTournamentId}/new', 'POST'] as const
}

export function getPostBroadcastBroadcastTournamentIdNewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.broadcast>[0]) {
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
      const { data, error } = await client.broadcast(params).new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBroadcastBroadcastTournamentIdNew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast>['new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.broadcast>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBroadcastBroadcastTournamentIdNewMutationOptions<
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

export function getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey(
  params: Parameters<typeof client.api.broadcast>[0],
  params2: Parameters<ReturnType<typeof client.api.broadcast>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.broadcast>>>[0],
) {
  return [
    'api',
    '/api/broadcast/{broadcastTournamentSlug}/{broadcastRoundSlug}/{broadcastRoundId}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryOptions<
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
  params: Parameters<typeof client.api.broadcast>[0],
  params2: Parameters<ReturnType<typeof client.api.broadcast>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.broadcast>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey
    >
  >({
    queryKey: getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .broadcast(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundId<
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
  params: () => Parameters<typeof client.api.broadcast>[0],
  params2: () => Parameters<ReturnType<typeof client.api.broadcast>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.api.broadcast>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.broadcast>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.broadcast.round>[0]) {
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
      const { data, error } = await client.broadcast.round(params).edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBroadcastRoundBroadcastRoundIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.broadcast.round>['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.broadcast.round>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBroadcastRoundBroadcastRoundIdEditMutationOptions<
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

export function getPostApiBroadcastRoundBroadcastRoundIdResetMutationKey() {
  return ['api', '/api/broadcast/round/{broadcastRoundId}/reset', 'POST'] as const
}

export function getPostApiBroadcastRoundBroadcastRoundIdResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.broadcast.round>[0]) {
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
      const { data, error } = await client.api.broadcast.round(params).reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBroadcastRoundBroadcastRoundIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.broadcast.round>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBroadcastRoundBroadcastRoundIdResetMutationOptions<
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

export function getPostApiBroadcastRoundBroadcastRoundIdPushMutationKey() {
  return ['api', '/api/broadcast/round/{broadcastRoundId}/push', 'POST'] as const
}

export function getPostApiBroadcastRoundBroadcastRoundIdPushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.broadcast.round>[0]) {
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
      const { data, error } = await client.api.broadcast.round(params).push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBroadcastRoundBroadcastRoundIdPush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.broadcast.round>['push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.broadcast.round>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBroadcastRoundBroadcastRoundIdPushMutationOptions<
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

export function getApiBroadcastMyRoundsQueryKey(
  options?: Parameters<(typeof client.api.broadcast)['my-rounds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/broadcast/my-rounds', keyArgs] as const
}

export function getApiBroadcastMyRoundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.broadcast)['my-rounds']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBroadcastMyRoundsQueryKey>
  >({
    queryKey: getApiBroadcastMyRoundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.broadcast['my-rounds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBroadcastMyRounds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.broadcast)['my-rounds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBroadcastMyRoundsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.broadcast)['my-rounds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBroadcastMyRoundsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiFidePlayerPlayerIdQueryKey(
  params: Parameters<typeof client.api.fide.player>[0],
) {
  return ['api', '/api/fide/player/{playerId}', params] as const
}

export function getApiFidePlayerPlayerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fide.player>[0],
  options?: Parameters<ReturnType<typeof client.api.fide.player>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFidePlayerPlayerIdQueryKey>
  >({
    queryKey: getApiFidePlayerPlayerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.fide
        .player(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiFidePlayerPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.fide.player>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFidePlayerPlayerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fide.player>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiFidePlayerPlayerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiFidePlayerPlayerIdRatingsQueryKey(
  params: Parameters<typeof client.api.fide.player>[0],
) {
  return ['api', '/api/fide/player/{playerId}/ratings', params] as const
}

export function getApiFidePlayerPlayerIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fide.player>[0],
  options?: Parameters<ReturnType<typeof client.api.fide.player>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFidePlayerPlayerIdRatingsQueryKey>
  >({
    queryKey: getApiFidePlayerPlayerIdRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.fide
        .player(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiFidePlayerPlayerIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.fide.player>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fide.player>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFidePlayerPlayerIdRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fide.player>['ratings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiFidePlayerPlayerIdRatingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiFidePlayerQueryKey(
  options: Parameters<typeof client.api.fide.player.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fide/player', keyArgs] as const
}

export function getApiFidePlayerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.fide.player.get>>['error'], null>,
>(options: Parameters<typeof client.api.fide.player.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFidePlayerQueryKey>
  >({
    queryKey: getApiFidePlayerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.fide.player.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFidePlayer<
  TData = Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.fide.player.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.fide.player.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiFidePlayerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.fide.player.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiFidePlayerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiSimulQueryKey() {
  return ['api', '/api/simul'] as const
}

export function getApiSimulQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.simul.get>>['error'], null>,
>(options?: Parameters<typeof client.api.simul.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSimulQueryKey>
  >({
    queryKey: getApiSimulQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.simul.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSimul<
  TData = Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.simul.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.simul.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSimulQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.simul.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSimulQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamTeamIdQueryKey(params: Parameters<typeof client.api.team>[0]) {
  return ['api', '/api/team/{teamId}', params] as const
}

export function getApiTeamTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamTeamIdQueryKey>
  >({
    queryKey: getApiTeamTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .team(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.team>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamTeamIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamTeamIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamAllQueryKey(options?: Parameters<typeof client.api.team.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/all', keyArgs] as const
}

export function getApiTeamAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.team.all.get>>['error'], null>,
>(options?: Parameters<typeof client.api.team.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamAllQueryKey>
  >({
    queryKey: getApiTeamAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.team.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.team.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.team.all.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.team.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamOfUsernameQueryKey(params: Parameters<typeof client.api.team.of>[0]) {
  return ['api', '/api/team/of/{username}', params] as const
}

export function getApiTeamOfUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.team.of>[0],
  options?: Parameters<ReturnType<typeof client.api.team.of>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamOfUsernameQueryKey>
  >({
    queryKey: getApiTeamOfUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.team
        .of(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamOfUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.team.of>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team.of>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamOfUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team.of>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamOfUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamSearchQueryKey(
  options?: Parameters<typeof client.api.team.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/search', keyArgs] as const
}

export function getApiTeamSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.team.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.team.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamSearchQueryKey>
  >({
    queryKey: getApiTeamSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.team.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamSearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.team.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.team.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.team.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamTeamIdUsersQueryKey(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/users', params, keyArgs] as const
}

export function getApiTeamTeamIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamTeamIdUsersQueryKey>
  >({
    queryKey: getApiTeamTeamIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .team(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamTeamIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.team>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamTeamIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTeamTeamIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiTeamTeamIdArenaQueryKey(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['arena']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/arena', params, keyArgs] as const
}

export function getApiTeamTeamIdArenaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['arena']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamTeamIdArenaQueryKey>
  >({
    queryKey: getApiTeamTeamIdArenaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .team(params)
        .arena.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamTeamIdArena<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.team>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['arena']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamTeamIdArenaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['arena']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTeamTeamIdArenaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.team>[0]) {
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
      const { data, error } = await client.team(params).join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeamTeamIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.team>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTeamTeamIdJoinMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.team>[0]) {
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
      const { data, error } = await client.team(params).quit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeamTeamIdQuit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['quit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.team>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTeamTeamIdQuitMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTeamTeamIdRequestsQueryKey(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team/{teamId}/requests', params, keyArgs] as const
}

export function getApiTeamTeamIdRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.team>[0],
  options?: Parameters<ReturnType<typeof client.api.team>['requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamTeamIdRequestsQueryKey>
  >({
    queryKey: getApiTeamTeamIdRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .team(params)
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamTeamIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.team>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.team>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamTeamIdRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.team>['requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTeamTeamIdRequestsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.team>[0],
  params2: Parameters<ReturnType<typeof client.api.team>['request']>[0],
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
        .team(params)
        .request(params2)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTeamTeamIdRequestUserIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.team>[0],
  params2: () => Parameters<ReturnType<typeof client.api.team>['request']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTeamTeamIdRequestUserIdAcceptMutationOptions<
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
  params: Parameters<typeof client.api.team>[0],
  params2: Parameters<ReturnType<typeof client.api.team>['request']>[0],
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
        .team(params)
        .request(params2)
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTeamTeamIdRequestUserIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.team>['request']>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.team>[0],
  params2: () => Parameters<ReturnType<typeof client.api.team>['request']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTeamTeamIdRequestUserIdDeclineMutationOptions<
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
  params: Parameters<typeof client.api.team>[0],
  params2: Parameters<ReturnType<typeof client.api.team>['kick']>[0],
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
      const { data, error } = await client.api.team(params).kick(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTeamTeamIdKickUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.team>['kick']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.team>[0],
  params2: () => Parameters<ReturnType<typeof client.api.team>['kick']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTeamTeamIdKickUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTeamUpdatesQueryKey(options?: Parameters<typeof client.team.updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/updates', keyArgs] as const
}

export function getTeamUpdatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.updates.get>>['error'], null>,
>(options?: Parameters<typeof client.team.updates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamUpdatesQueryKey>
  >({
    queryKey: getTeamUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team.updates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTeamUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.updates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.team.updates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.updates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamUpdatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTeamUpdatesTeamIdQueryKey(
  params: Parameters<typeof client.team.updates>[0],
  options?: Parameters<ReturnType<typeof client.team.updates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/updates/{teamId}', params, keyArgs] as const
}

export function getTeamUpdatesTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.updates>[0],
  options?: Parameters<ReturnType<typeof client.team.updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamUpdatesTeamIdQueryKey>
  >({
    queryKey: getTeamUpdatesTeamIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team
        .updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamUpdatesTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.team.updates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamUpdatesTeamIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team.updates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamUpdatesTeamIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.team>[0]) {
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
      const { data, error } = await client.team(params)['pm-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeamTeamIdPmAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team>['pm-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.team>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTeamTeamIdPmAllMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiStreamerLiveQueryKey() {
  return ['api', '/api/streamer/live'] as const
}

export function getApiStreamerLiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.streamer.live.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.streamer.live.get>>['error'], null>,
>(options?: Parameters<typeof client.api.streamer.live.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.streamer.live.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiStreamerLiveQueryKey>
  >({
    queryKey: getApiStreamerLiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.streamer.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiStreamerLive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.streamer.live.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.streamer.live.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.streamer.live.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStreamerLiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.streamer.live.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiStreamerLiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCrosstableUser1User2QueryKey(
  params: Parameters<typeof client.api.crosstable>[0],
  params2: Parameters<ReturnType<typeof client.api.crosstable>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/crosstable/{user1}/{user2}', params, params2, keyArgs] as const
}

export function getApiCrosstableUser1User2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.crosstable>[0],
  params2: Parameters<ReturnType<typeof client.api.crosstable>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCrosstableUser1User2QueryKey>
  >({
    queryKey: getApiCrosstableUser1User2QueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .crosstable(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCrosstableUser1User2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.crosstable>[0],
  params2: () => Parameters<ReturnType<typeof client.api.crosstable>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCrosstableUser1User2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.crosstable>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCrosstableUser1User2QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPlayerAutocompleteQueryKey(
  options: Parameters<typeof client.api.player.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/player/autocomplete', keyArgs] as const
}

export function getApiPlayerAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.player.autocomplete.get>>['error'], null>,
>(options: Parameters<typeof client.api.player.autocomplete.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPlayerAutocompleteQueryKey>
  >({
    queryKey: getApiPlayerAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.player.autocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPlayerAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.player.autocomplete.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.player.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPlayerAutocompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.player.autocomplete.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPlayerAutocompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUserUsernameNoteQueryKey(params: Parameters<typeof client.api.user>[0]) {
  return ['api', '/api/user/{username}/note', params] as const
}

export function getApiUserUsernameNoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['note']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameNoteQueryKey>
  >({
    queryKey: getApiUserUsernameNoteQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .note.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserUsernameNote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameNoteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['note']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserUsernameNoteQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.user>[0]) {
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
      const { data, error } = await client.api.user(params).note.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUserUsernameNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiUserUsernameNoteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRelFollowingQueryKey() {
  return ['api', '/api/rel/following'] as const
}

export function getApiRelFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rel.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rel.following.get>>['error'], null>,
>(options?: Parameters<typeof client.api.rel.following.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.rel.following.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRelFollowingQueryKey>
  >({
    queryKey: getApiRelFollowingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.rel.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiRelFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.rel.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.rel.following.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.rel.following.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRelFollowingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.rel.following.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRelFollowingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rel.follow>[0]) {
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
      const { data, error } = await client.api.rel.follow(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRelFollowUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.follow>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rel.follow>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRelFollowUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rel.unfollow>[0]) {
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
      const { data, error } = await client.api.rel.unfollow(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRelUnfollowUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.unfollow>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rel.unfollow>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRelUnfollowUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rel.block>[0]) {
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
      const { data, error } = await client.api.rel.block(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRelBlockUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.block>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rel.block>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRelBlockUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.rel.unblock>[0]) {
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
      const { data, error } = await client.api.rel.unblock(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRelUnblockUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rel.unblock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.rel.unblock>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRelUnblockUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiStreamEventQueryKey() {
  return ['api', '/api/stream/event'] as const
}

export function getApiStreamEventQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.stream.event.get>>['error'], null>,
>(options?: Parameters<typeof client.api.stream.event.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiStreamEventQueryKey>
  >({
    queryKey: getApiStreamEventQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.stream.event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiStreamEvent<
  TData = Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.stream.event.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.stream.event.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiStreamEventQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.stream.event.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiStreamEventQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiBoardSeek<
  TError = Exclude<Awaited<ReturnType<typeof client.api.board.seek.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.board.seek.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.board.seek.post>[0]
            options?: Parameters<typeof client.api.board.seek.post>[1]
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
    const mutationDefaults = getPostApiBoardSeekMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBoardGameStreamGameIdQueryKey(
  params: Parameters<typeof client.api.board.game.stream>[0],
) {
  return ['api', '/api/board/game/stream/{gameId}', params] as const
}

export function getApiBoardGameStreamGameIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.board.game.stream>[0],
  options?: Parameters<ReturnType<typeof client.api.board.game.stream>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBoardGameStreamGameIdQueryKey>
  >({
    queryKey: getApiBoardGameStreamGameIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.board.game
        .stream(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBoardGameStreamGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.board.game.stream>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game.stream>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBoardGameStreamGameIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.board.game.stream>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBoardGameStreamGameIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.board.game>[0],
  params2: Parameters<ReturnType<typeof client.api.board.game>['move']>[0],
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
      const { data, error } = await client.api.board.game(params).move(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdMoveMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  params2: () => Parameters<ReturnType<typeof client.api.board.game>['move']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdMoveMoveMutationOptions<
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

export function getApiBoardGameGameIdChatQueryKey(
  params: Parameters<typeof client.api.board.game>[0],
) {
  return ['api', '/api/board/game/{gameId}/chat', params] as const
}

export function getApiBoardGameGameIdChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.board.game>[0],
  options?: Parameters<ReturnType<typeof client.api.board.game>['chat']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBoardGameGameIdChatQueryKey>
  >({
    queryKey: getApiBoardGameGameIdChatQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.board
        .game(params)
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBoardGameGameIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBoardGameGameIdChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.board.game>['chat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBoardGameGameIdChatQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.board.game>[0]) {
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
      const { data, error } = await client.api.board.game(params).chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdChatMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.board.game>[0]) {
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
      const { data, error } = await client.api.board.game(params).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdAbortMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.board.game>[0]) {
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
      const { data, error } = await client.api.board.game(params).resign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdResign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['resign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdResignMutationOptions<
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
  params: Parameters<typeof client.api.board.game>[0],
  params2: Parameters<ReturnType<typeof client.api.board.game>['draw']>[0],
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
      const { data, error } = await client.api.board.game(params).draw(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdDrawAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['draw']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  params2: () => Parameters<ReturnType<typeof client.api.board.game>['draw']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdDrawAcceptMutationOptions<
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
  params: Parameters<typeof client.api.board.game>[0],
  params2: Parameters<ReturnType<typeof client.api.board.game>['takeback']>[0],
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
        .game(params)
        .takeback(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdTakebackAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.board.game>['takeback']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  params2: () => Parameters<ReturnType<typeof client.api.board.game>['takeback']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdTakebackAcceptMutationOptions<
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

export function getPostApiBoardGameGameIdClaimVictoryMutationKey() {
  return ['api', '/api/board/game/{gameId}/claim-victory', 'POST'] as const
}

export function getPostApiBoardGameGameIdClaimVictoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.board.game>[0]) {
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
        .game(params)
        ['claim-victory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdClaimVictory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdClaimVictoryMutationOptions<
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

export function getPostApiBoardGameGameIdClaimDrawMutationKey() {
  return ['api', '/api/board/game/{gameId}/claim-draw', 'POST'] as const
}

export function getPostApiBoardGameGameIdClaimDrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.board.game>[0]) {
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
      const { data, error } = await client.api.board.game(params)['claim-draw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdClaimDraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdClaimDrawMutationOptions<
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

export function getPostApiBoardGameGameIdBerserkMutationKey() {
  return ['api', '/api/board/game/{gameId}/berserk', 'POST'] as const
}

export function getPostApiBoardGameGameIdBerserkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['berserk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.board.game>[0]) {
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
      const { data, error } = await client.api.board.game(params).berserk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBoardGameGameIdBerserk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.board.game>['berserk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.board.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBoardGameGameIdBerserkMutationOptions<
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

export function getApiBotOnlineQueryKey(options?: Parameters<typeof client.api.bot.online.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bot/online', keyArgs] as const
}

export function getApiBotOnlineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bot.online.get>>['error'], null>,
>(options?: Parameters<typeof client.api.bot.online.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBotOnlineQueryKey>
  >({
    queryKey: getApiBotOnlineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.bot.online.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBotOnline<
  TData = Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.bot.online.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.bot.online.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiBotOnlineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.bot.online.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBotOnlineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiBotAccountUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bot.account.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotAccountUpgradeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBotGameStreamGameIdQueryKey(
  params: Parameters<typeof client.api.bot.game.stream>[0],
) {
  return ['api', '/api/bot/game/stream/{gameId}', params] as const
}

export function getApiBotGameStreamGameIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bot.game.stream>[0],
  options?: Parameters<ReturnType<typeof client.api.bot.game.stream>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBotGameStreamGameIdQueryKey>
  >({
    queryKey: getApiBotGameStreamGameIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.bot.game
        .stream(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBotGameStreamGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.bot.game.stream>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game.stream>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBotGameStreamGameIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bot.game.stream>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBotGameStreamGameIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.bot.game>[0],
  params2: Parameters<ReturnType<typeof client.api.bot.game>['move']>[0],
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
      const { data, error } = await client.api.bot.game(params).move(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdMoveMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  params2: () => Parameters<ReturnType<typeof client.api.bot.game>['move']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdMoveMoveMutationOptions<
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

export function getApiBotGameGameIdChatQueryKey(params: Parameters<typeof client.api.bot.game>[0]) {
  return ['api', '/api/bot/game/{gameId}/chat', params] as const
}

export function getApiBotGameGameIdChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bot.game>[0],
  options?: Parameters<ReturnType<typeof client.api.bot.game>['chat']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBotGameGameIdChatQueryKey>
  >({
    queryKey: getApiBotGameGameIdChatQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.bot
        .game(params)
        .chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBotGameGameIdChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBotGameGameIdChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bot.game>['chat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBotGameGameIdChatQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.bot.game>[0]) {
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
      const { data, error } = await client.api.bot.game(params).chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdChatMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.bot.game>[0]) {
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
      const { data, error } = await client.api.bot.game(params).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdAbortMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.bot.game>[0]) {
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
      const { data, error } = await client.api.bot.game(params).resign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdResign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['resign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdResignMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.bot.game>[0],
  params2: Parameters<ReturnType<typeof client.api.bot.game>['draw']>[0],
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
      const { data, error } = await client.api.bot.game(params).draw(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdDrawAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['draw']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  params2: () => Parameters<ReturnType<typeof client.api.bot.game>['draw']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdDrawAcceptMutationOptions<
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
  params: Parameters<typeof client.api.bot.game>[0],
  params2: Parameters<ReturnType<typeof client.api.bot.game>['takeback']>[0],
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
        .game(params)
        .takeback(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdTakebackAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.bot.game>['takeback']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  params2: () => Parameters<ReturnType<typeof client.api.bot.game>['takeback']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdTakebackAcceptMutationOptions<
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

export function getPostApiBotGameGameIdClaimVictoryMutationKey() {
  return ['api', '/api/bot/game/{gameId}/claim-victory', 'POST'] as const
}

export function getPostApiBotGameGameIdClaimVictoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.bot.game>[0]) {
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
      const { data, error } = await client.api.bot.game(params)['claim-victory'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdClaimVictory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-victory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdClaimVictoryMutationOptions<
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

export function getPostApiBotGameGameIdClaimDrawMutationKey() {
  return ['api', '/api/bot/game/{gameId}/claim-draw', 'POST'] as const
}

export function getPostApiBotGameGameIdClaimDrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.bot.game>[0]) {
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
      const { data, error } = await client.api.bot.game(params)['claim-draw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBotGameGameIdClaimDraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bot.game>['claim-draw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.bot.game>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBotGameGameIdClaimDrawMutationOptions<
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

export function getApiChallengeQueryKey() {
  return ['api', '/api/challenge'] as const
}

export function getApiChallengeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.get>>['error'], null>,
>(options?: Parameters<typeof client.api.challenge.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiChallengeQueryKey>
  >({
    queryKey: getApiChallengeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.challenge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiChallenge<
  TData = Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.challenge.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiChallengeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.challenge.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiChallengeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.challenge>[0]) {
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
      const { data, error } = await client.api.challenge(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiChallengeUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.challenge>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiChallengeChallengeIdShowQueryKey(
  params: Parameters<typeof client.api.challenge>[0],
) {
  return ['api', '/api/challenge/{challengeId}/show', params] as const
}

export function getApiChallengeChallengeIdShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.challenge>[0],
  options?: Parameters<ReturnType<typeof client.api.challenge>['show']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiChallengeChallengeIdShowQueryKey>
  >({
    queryKey: getApiChallengeChallengeIdShowQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .challenge(params)
        .show.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiChallengeChallengeIdShow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.challenge>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.challenge>['show']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiChallengeChallengeIdShowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.challenge>['show']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiChallengeChallengeIdShowQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.challenge>[0]) {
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
      const { data, error } = await client.api.challenge(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiChallengeChallengeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.challenge>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeChallengeIdAcceptMutationOptions<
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

export function getPostApiChallengeChallengeIdDeclineMutationKey() {
  return ['api', '/api/challenge/{challengeId}/decline', 'POST'] as const
}

export function getPostApiChallengeChallengeIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.challenge>[0]) {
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
      const { data, error } = await client.api.challenge(params).decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiChallengeChallengeIdDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.challenge>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeChallengeIdDeclineMutationOptions<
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

export function getPostApiChallengeChallengeIdCancelMutationKey() {
  return ['api', '/api/challenge/{challengeId}/cancel', 'POST'] as const
}

export function getPostApiChallengeChallengeIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.challenge>[0]) {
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
      const { data, error } = await client.api.challenge(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiChallengeChallengeIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.challenge>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeChallengeIdCancelMutationOptions<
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

export function createPostApiChallengeAi<
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.ai.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeAiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiChallengeOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.api.challenge.open.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeOpenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.challenge>[0]) {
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
      const { data, error } = await client.api.challenge(params)['start-clocks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiChallengeGameIdStartClocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.challenge>['start-clocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.challenge>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChallengeGameIdStartClocksMutationOptions<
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

export function getApiBulkPairingQueryKey() {
  return ['api', '/api/bulk-pairing'] as const
}

export function getApiBulkPairingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['bulk-pairing']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkPairingQueryKey>
  >({
    queryKey: getApiBulkPairingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['bulk-pairing'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBulkPairing<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['bulk-pairing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBulkPairingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['bulk-pairing']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBulkPairingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiBulkPairing<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['bulk-pairing']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBulkPairingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['bulk-pairing']>[0]) {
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
      const { data, error } = await client.api['bulk-pairing'](params)['start-clocks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiBulkPairingIdStartClocks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['start-clocks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBulkPairingIdStartClocksMutationOptions<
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

export function getApiBulkPairingIdQueryKey(
  params: Parameters<(typeof client.api)['bulk-pairing']>[0],
) {
  return ['api', '/api/bulk-pairing/{id}', params] as const
}

export function getApiBulkPairingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkPairingIdQueryKey>
  >({
    queryKey: getApiBulkPairingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['bulk-pairing'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBulkPairingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBulkPairingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBulkPairingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['bulk-pairing']>[0]) {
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
      const { data, error } = await client.api['bulk-pairing'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiBulkPairingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiBulkPairingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBulkPairingIdGamesQueryKey(
  params: Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk-pairing/{id}/games', params, keyArgs] as const
}

export function getApiBulkPairingIdGamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBulkPairingIdGamesQueryKey>
  >({
    queryKey: getApiBulkPairingIdGamesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['bulk-pairing'](params).games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBulkPairingIdGames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['bulk-pairing']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBulkPairingIdGamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['bulk-pairing']>['games']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBulkPairingIdGamesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.round>[0],
  params2: Parameters<ReturnType<typeof client.api.round>['add-time']>[0],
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
        .round(params)
        ['add-time'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiRoundGameIdAddTimeSeconds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.round>['add-time']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.round>[0],
  params2: () => Parameters<ReturnType<typeof client.api.round>['add-time']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiRoundGameIdAddTimeSecondsMutationOptions<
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

export function createPostApiTokenAdminChallenge<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.token)['admin-challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTokenAdminChallengeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboxUsernameMutationKey() {
  return ['inbox', '/inbox/{username}', 'POST'] as const
}

export function getPostInboxUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inbox>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.inbox>[0]) {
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
      const { data, error } = await client.inbox(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboxUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inbox>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.inbox>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInboxUsernameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCloudEvalQueryKey(
  options: Parameters<(typeof client.api)['cloud-eval']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloud-eval', keyArgs] as const
}

export function getApiCloudEvalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api)['cloud-eval']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudEvalQueryKey>
  >({
    queryKey: getApiCloudEvalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['cloud-eval'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCloudEval<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['cloud-eval']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCloudEvalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['cloud-eval']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCloudEvalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiExternalEngineQueryKey() {
  return ['api', '/api/external-engine'] as const
}

export function getApiExternalEngineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['external-engine']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiExternalEngineQueryKey>
  >({
    queryKey: getApiExternalEngineQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['external-engine'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiExternalEngine<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['external-engine']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiExternalEngineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['external-engine']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiExternalEngineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiExternalEngine<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiExternalEngineMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiExternalEngineIdQueryKey(
  params: Parameters<(typeof client.api)['external-engine']>[0],
) {
  return ['api', '/api/external-engine/{id}', params] as const
}

export function getApiExternalEngineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['external-engine']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiExternalEngineIdQueryKey>
  >({
    queryKey: getApiExternalEngineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['external-engine'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiExternalEngineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['external-engine']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiExternalEngineIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['external-engine']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiExternalEngineIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['external-engine']>[0]) {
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
      const { data, error } = await client.api['external-engine'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiExternalEngineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['external-engine']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiExternalEngineIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['external-engine']>[0]) {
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
      const { data, error } = await client.api['external-engine'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiExternalEngineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['external-engine']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['external-engine']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiExternalEngineIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['external-engine']>[0]) {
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
      const { data, error } = await client.api['external-engine'](params).analyse.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiExternalEngineIdAnalyse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['external-engine']>['analyse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['external-engine']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiExternalEngineIdAnalyseMutationOptions<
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

export function createPostApiExternalEngineWork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['external-engine']['work']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiExternalEngineWorkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['external-engine']['work']>[0]) {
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
      const { data, error } = await client.api['external-engine'].work(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiExternalEngineWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['external-engine']['work']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['external-engine']['work']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiExternalEngineWorkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauthQueryKey(options: Parameters<typeof client.oauth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth', keyArgs] as const
}

export function getOauthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthQueryKey>
  >({
    queryKey: getOauthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauth<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOauthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.token.post>[0]
            options?: Parameters<typeof client.api.token.post>[1]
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
    const mutationDefaults = getPostApiTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.token.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.token.delete>[0]
            options?: Parameters<typeof client.api.token.delete>[1]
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
    const mutationDefaults = getDeleteApiTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiTokenTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.token.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.token.test.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.token.test.post>[0]
            options?: Parameters<typeof client.api.token.test.post>[1]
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
    const mutationDefaults = getPostApiTokenTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMastersQueryKey(options?: Parameters<typeof client.masters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masters', '/masters', keyArgs] as const
}

export function getMastersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masters.get>>['error'], null>,
>(options?: Parameters<typeof client.masters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMastersQueryKey>
  >({
    queryKey: getMastersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasters<
  TData = Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.masters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMastersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMastersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLichessQueryKey(options?: Parameters<typeof client.lichess.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lichess', '/lichess', keyArgs] as const
}

export function getLichessQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lichess.get>>['error'], null>,
>(options?: Parameters<typeof client.lichess.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLichessQueryKey>
  >({
    queryKey: getLichessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lichess.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLichess<
  TData = Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lichess.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lichess.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLichessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lichess.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLichessQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlayerQueryKey(options: Parameters<typeof client.player.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['player', '/player', keyArgs] as const
}

export function getPlayerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.get>>['error'], null>,
>(options: Parameters<typeof client.player.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayerQueryKey>
  >({
    queryKey: getPlayerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.player.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlayer<
  TData = Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.player.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.player.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlayerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.player.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlayerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMastersPgnGameIdQueryKey(params: Parameters<typeof client.masters.pgn>[0]) {
  return ['masters', '/masters/pgn/{gameId}', params] as const
}

export function getMastersPgnGameIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masters.pgn>[0],
  options?: Parameters<ReturnType<typeof client.masters.pgn>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMastersPgnGameIdQueryKey>
  >({
    queryKey: getMastersPgnGameIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masters
        .pgn(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMastersPgnGameId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masters.pgn>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masters.pgn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMastersPgnGameIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masters.pgn>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMastersPgnGameIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStandardQueryKey(options: Parameters<typeof client.standard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standard', '/standard', keyArgs] as const
}

export function getStandardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.standard.get>>['error'], null>,
>(options: Parameters<typeof client.standard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStandardQueryKey>
  >({
    queryKey: getStandardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.standard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStandard<
  TData = Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.standard.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.standard.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStandardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.standard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStandardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAtomicQueryKey(options: Parameters<typeof client.atomic.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['atomic', '/atomic', keyArgs] as const
}

export function getAtomicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atomic.get>>['error'], null>,
>(options: Parameters<typeof client.atomic.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAtomicQueryKey>
  >({
    queryKey: getAtomicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.atomic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAtomic<
  TData = Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atomic.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.atomic.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAtomicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.atomic.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAtomicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAntichessQueryKey(options: Parameters<typeof client.antichess.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['antichess', '/antichess', keyArgs] as const
}

export function getAntichessQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.antichess.get>>['error'], null>,
>(options: Parameters<typeof client.antichess.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAntichessQueryKey>
  >({
    queryKey: getAntichessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.antichess.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAntichess<
  TData = Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.antichess.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.antichess.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAntichessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.antichess.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAntichessQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
