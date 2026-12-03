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

export function getAuthKey() {
  return ['auth'] as const
}

export function getScrobbleKey() {
  return ['scrobble'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostAuthPollMutationKey() {
  return ['auth', '/auth/poll', 'POST'] as const
}

export function getPostAuthPollMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.poll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.poll.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.poll.post>[0]
      options?: Parameters<typeof client.auth.poll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.poll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.poll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.poll.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.poll.post>[0]
            options?: Parameters<typeof client.auth.poll.post>[1]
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
  const mutationDefaults = getPostAuthPollMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthStartMutationKey() {
  return ['auth', '/auth/start', 'POST'] as const
}

export function getPostAuthStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.start.post>[0]
      options?: Parameters<typeof client.auth.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthStart<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.start.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.start.post>[0]
            options?: Parameters<typeof client.auth.start.post>[1]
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
  const mutationDefaults = getPostAuthStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthValidateQueryKey() {
  return ['auth', '/auth/validate'] as const
}

export function getAuthValidateQueryOptions(
  options?: Parameters<typeof client.auth.validate.get>[0],
) {
  return {
    queryKey: getAuthValidateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthValidate<
  TData = Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthValidateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.validate.get({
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

export function getPostScrobbleEpisodesMutationKey() {
  return ['scrobble', '/scrobble/episodes', 'POST'] as const
}

export function getPostScrobbleEpisodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.episodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrobble.episodes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrobble.episodes.post>[0]
      options?: Parameters<typeof client.scrobble.episodes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrobbleEpisodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrobble.episodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrobbleEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.episodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.scrobble.episodes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.episodes.post>[0]
            options?: Parameters<typeof client.scrobble.episodes.post>[1]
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
  const mutationDefaults = getPostScrobbleEpisodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutScrobbleEpisodesEpisodeIdMutationKey() {
  return ['scrobble', '/scrobble/episodes/{episode_id}', 'PUT'] as const
}

export function getPutScrobbleEpisodesEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scrobble.episodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScrobbleEpisodesEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrobble.episodes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScrobbleEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrobble.episodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[1]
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
  const mutationDefaults = getPutScrobbleEpisodesEpisodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostScrobbleShowsMutationKey() {
  return ['scrobble', '/scrobble/shows', 'POST'] as const
}

export function getPostScrobbleShowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.shows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrobble.shows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrobble.shows.post>[0]
      options?: Parameters<typeof client.scrobble.shows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrobbleShowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrobble.shows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrobbleShows<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.shows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.shows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.shows.post>[0]
            options?: Parameters<typeof client.scrobble.shows.post>[1]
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
  const mutationDefaults = getPostScrobbleShowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScrobbleShowsShowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scrobble.shows>[0]>,
) {
  return ['scrobble', '/scrobble/shows/{show_id}', toValue(params)] as const
}

export function getScrobbleShowsShowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scrobble.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.scrobble.shows>['get']>[0],
) {
  return {
    queryKey: computed(() => getScrobbleShowsShowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scrobble
        .shows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScrobbleShowsShowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrobble.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrobbleShowsShowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrobble.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScrobbleShowsShowIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scrobble
          .shows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserEpisodesQueryKey(options?: Parameters<typeof client.user.episodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/episodes', keyArgs] as const
}

export function getUserEpisodesQueryOptions(
  options?: Parameters<typeof client.user.episodes.get>[0],
) {
  return {
    queryKey: getUserEpisodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
          ReturnType<typeof getUserEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserEpisodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.episodes.get({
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

export function getUserEpisodesEpisodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>,
) {
  return ['user', '/user/episodes/{episode_id}', toValue(params)] as const
}

export function getUserEpisodesEpisodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>,
  options?: Parameters<ReturnType<typeof client.user.episodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserEpisodesEpisodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user
        .episodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserEpisodesEpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserEpisodesEpisodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserEpisodesEpisodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user
          .episodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserEpisodesEpisodeIdMutationKey() {
  return ['user', '/user/episodes/{episode_id}', 'PUT'] as const
}

export function getPutUserEpisodesEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.episodes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.episodes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserEpisodesEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.episodes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user.episodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.episodes>['put']>[1]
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
  const mutationDefaults = getPutUserEpisodesEpisodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserEpisodesEpisodeIdMutationKey() {
  return ['user', '/user/episodes/{episode_id}', 'DELETE'] as const
}

export function getDeleteUserEpisodesEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserEpisodesEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.episodes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.episodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[1]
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
  const mutationDefaults = getDeleteUserEpisodesEpisodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getUserFollowsNetworksQueryKey(
  options?: Parameters<typeof client.user.follows.networks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/networks', keyArgs] as const
}

export function getUserFollowsNetworksQueryOptions(
  options?: Parameters<typeof client.user.follows.networks.get>[0],
) {
  return {
    queryKey: getUserFollowsNetworksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsNetworks<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.follows.networks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user.follows.networks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsNetworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserFollowsNetworksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows.networks.get({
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

export function getUserFollowsNetworksNetworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>,
) {
  return ['user', '/user/follows/networks/{network_id}', toValue(params)] as const
}

export function getUserFollowsNetworksNetworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.user.follows.networks>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserFollowsNetworksNetworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows
        .networks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsNetworksNetworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserFollowsNetworksNetworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows
          .networks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserFollowsNetworksNetworkIdMutationKey() {
  return ['user', '/user/follows/networks/{network_id}', 'PUT'] as const
}

export function getPutUserFollowsNetworksNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserFollowsNetworksNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows.networks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserFollowsNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[1]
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
  const mutationDefaults = getPutUserFollowsNetworksNetworkIdMutationOptions<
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

export function getDeleteUserFollowsNetworksNetworkIdMutationKey() {
  return ['user', '/user/follows/networks/{network_id}', 'DELETE'] as const
}

export function getDeleteUserFollowsNetworksNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFollowsNetworksNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows
        .networks(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserFollowsNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[1]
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
  const mutationDefaults = getDeleteUserFollowsNetworksNetworkIdMutationOptions<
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

export function getUserFollowsPeopleQueryKey(
  options?: Parameters<typeof client.user.follows.people.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/people', keyArgs] as const
}

export function getUserFollowsPeopleQueryOptions(
  options?: Parameters<typeof client.user.follows.people.get>[0],
) {
  return {
    queryKey: getUserFollowsPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsPeople<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.people.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.follows.people.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user.follows.people.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserFollowsPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows.people.get({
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

export function getUserFollowsPeoplePersonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>,
) {
  return ['user', '/user/follows/people/{person_id}', toValue(params)] as const
}

export function getUserFollowsPeoplePersonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>,
  options?: Parameters<ReturnType<typeof client.user.follows.people>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserFollowsPeoplePersonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows
        .people(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsPeoplePersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsPeoplePersonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserFollowsPeoplePersonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows
          .people(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserFollowsPeoplePersonIdMutationKey() {
  return ['user', '/user/follows/people/{person_id}', 'PUT'] as const
}

export function getPutUserFollowsPeoplePersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserFollowsPeoplePersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows.people(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserFollowsPeoplePersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[1]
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
  const mutationDefaults = getPutUserFollowsPeoplePersonIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserFollowsPeoplePersonIdMutationKey() {
  return ['user', '/user/follows/people/{person_id}', 'DELETE'] as const
}

export function getDeleteUserFollowsPeoplePersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFollowsPeoplePersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows
        .people(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserFollowsPeoplePersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.people>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[1]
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
  const mutationDefaults = getDeleteUserFollowsPeoplePersonIdMutationOptions<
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

export function getUserFollowsShowsQueryKey(
  options?: Parameters<typeof client.user.follows.shows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/shows', keyArgs] as const
}

export function getUserFollowsShowsQueryOptions(
  options?: Parameters<typeof client.user.follows.shows.get>[0],
) {
  return {
    queryKey: getUserFollowsShowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsShows<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.follows.shows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user.follows.shows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsShowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserFollowsShowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows.shows.get({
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

export function getUserFollowsShowsShowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>,
) {
  return ['user', '/user/follows/shows/{show_id}', toValue(params)] as const
}

export function getUserFollowsShowsShowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.user.follows.shows>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserFollowsShowsShowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows
        .shows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsShowsShowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsShowsShowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserFollowsShowsShowIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows
          .shows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserFollowsShowsShowIdMutationKey() {
  return ['user', '/user/follows/shows/{show_id}', 'PUT'] as const
}

export function getPutUserFollowsShowsShowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserFollowsShowsShowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows.shows(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserFollowsShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[1]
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
  const mutationDefaults = getPutUserFollowsShowsShowIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserFollowsShowsShowIdMutationKey() {
  return ['user', '/user/follows/shows/{show_id}', 'DELETE'] as const
}

export function getDeleteUserFollowsShowsShowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFollowsShowsShowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows.shows(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserFollowsShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[1]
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
  const mutationDefaults = getDeleteUserFollowsShowsShowIdMutationOptions<TError, TOnMutateResult>(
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

export function getUserFollowsWebchannelsQueryKey(
  options?: Parameters<typeof client.user.follows.webchannels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/webchannels', keyArgs] as const
}

export function getUserFollowsWebchannelsQueryOptions(
  options?: Parameters<typeof client.user.follows.webchannels.get>[0],
) {
  return {
    queryKey: getUserFollowsWebchannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows.webchannels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsWebchannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.webchannels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsWebchannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.webchannels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserFollowsWebchannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows.webchannels.get({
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

export function getUserFollowsWebchannelsWebchannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>,
) {
  return ['user', '/user/follows/webchannels/{webchannel_id}', toValue(params)] as const
}

export function getUserFollowsWebchannelsWebchannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>,
  options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserFollowsWebchannelsWebchannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.follows
        .webchannels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserFollowsWebchannelsWebchannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFollowsWebchannelsWebchannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserFollowsWebchannelsWebchannelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.follows
          .webchannels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserFollowsWebchannelsWebchannelIdMutationKey() {
  return ['user', '/user/follows/webchannels/{webchannel_id}', 'PUT'] as const
}

export function getPutUserFollowsWebchannelsWebchannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserFollowsWebchannelsWebchannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows
        .webchannels(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserFollowsWebchannelsWebchannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[1]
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
  const mutationDefaults = getPutUserFollowsWebchannelsWebchannelIdMutationOptions<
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

export function getDeleteUserFollowsWebchannelsWebchannelIdMutationKey() {
  return ['user', '/user/follows/webchannels/{webchannel_id}', 'DELETE'] as const
}

export function getDeleteUserFollowsWebchannelsWebchannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFollowsWebchannelsWebchannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.follows
        .webchannels(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserFollowsWebchannelsWebchannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.follows.webchannels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[1]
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
  const mutationDefaults = getDeleteUserFollowsWebchannelsWebchannelIdMutationOptions<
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

export function getUserTagsQueryKey() {
  return ['user', '/user/tags'] as const
}

export function getUserTagsQueryOptions(options?: Parameters<typeof client.user.tags.get>[0]) {
  return {
    queryKey: getUserTagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserTags<
  TData = Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getUserTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserTagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.tags.get({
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

export function getPostUserTagsMutationKey() {
  return ['user', '/user/tags', 'POST'] as const
}

export function getPostUserTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.tags.post>[0]
      options?: Parameters<typeof client.user.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserTags<
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.tags.post>[0]
            options?: Parameters<typeof client.user.tags.post>[1]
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
  const mutationDefaults = getPostUserTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserTagsTagIdMutationKey() {
  return ['user', '/user/tags/{tag_id}', 'DELETE'] as const
}

export function getDeleteUserTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.tags>['delete']>[1]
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
  const mutationDefaults = getDeleteUserTagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUserTagsTagIdMutationKey() {
  return ['user', '/user/tags/{tag_id}', 'PATCH'] as const
}

export function getPatchUserTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.tags>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.user.tags>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.tags(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user.tags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.user.tags>['patch']>[1]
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
  const mutationDefaults = getPatchUserTagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserTagsTagIdShowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/tags/{tag_id}/shows', toValue(params), keyArgs] as const
}

export function getUserTagsTagIdShowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserTagsTagIdShowsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user
        .tags(toValue(params))
        .shows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserTagsTagIdShows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserTagsTagIdShowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserTagsTagIdShowsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user
          .tags(toValue(params))
          .shows.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserTagsTagIdShowsShowIdMutationKey() {
  return ['user', '/user/tags/{tag_id}/shows/{show_id}', 'PUT'] as const
}

export function getPutUserTagsTagIdShowsShowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user.tags>['shows']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserTagsTagIdShowsShowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user
        .tags(toValue(params))
        .shows(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserTagsTagIdShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user.tags>['shows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[1]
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
  const mutationDefaults = getPutUserTagsTagIdShowsShowIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserTagsTagIdShowsShowIdMutationKey() {
  return ['user', '/user/tags/{tag_id}/shows/{show_id}', 'DELETE'] as const
}

export function getDeleteUserTagsTagIdShowsShowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user.tags>['shows']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserTagsTagIdShowsShowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user
        .tags(toValue(params))
        .shows(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserTagsTagIdShowsShowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user.tags>['shows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']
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
  const mutationDefaults = getDeleteUserTagsTagIdShowsShowIdMutationOptions<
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

export function getUserVotesEpisodesQueryKey() {
  return ['user', '/user/votes/episodes'] as const
}

export function getUserVotesEpisodesQueryOptions(
  options?: Parameters<typeof client.user.votes.episodes.get>[0],
) {
  return {
    queryKey: getUserVotesEpisodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.votes.episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserVotesEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserVotesEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.votes.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserVotesEpisodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.votes.episodes.get({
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

export function getUserVotesEpisodesEpisodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>,
) {
  return ['user', '/user/votes/episodes/{episode_id}', toValue(params)] as const
}

export function getUserVotesEpisodesEpisodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>,
  options?: Parameters<ReturnType<typeof client.user.votes.episodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserVotesEpisodesEpisodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.votes
        .episodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserVotesEpisodesEpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserVotesEpisodesEpisodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.votes.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserVotesEpisodesEpisodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.votes
          .episodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserVotesEpisodesEpisodeIdMutationKey() {
  return ['user', '/user/votes/episodes/{episode_id}', 'PUT'] as const
}

export function getPutUserVotesEpisodesEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserVotesEpisodesEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.votes.episodes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserVotesEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[1]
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
  const mutationDefaults = getPutUserVotesEpisodesEpisodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserVotesEpisodesEpisodeIdMutationKey() {
  return ['user', '/user/votes/episodes/{episode_id}', 'DELETE'] as const
}

export function getDeleteUserVotesEpisodesEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserVotesEpisodesEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.votes
        .episodes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserVotesEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.episodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[1]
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
  const mutationDefaults = getDeleteUserVotesEpisodesEpisodeIdMutationOptions<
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

export function getUserVotesShowsQueryKey(
  options?: Parameters<typeof client.user.votes.shows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/votes/shows', keyArgs] as const
}

export function getUserVotesShowsQueryOptions(
  options?: Parameters<typeof client.user.votes.shows.get>[0],
) {
  return {
    queryKey: getUserVotesShowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.votes.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserVotesShows<
  TData = Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
          ReturnType<typeof getUserVotesShowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.votes.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserVotesShowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.votes.shows.get({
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

export function getUserVotesShowsShowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>,
) {
  return ['user', '/user/votes/shows/{show_id}', toValue(params)] as const
}

export function getUserVotesShowsShowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.user.votes.shows>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserVotesShowsShowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.votes
        .shows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserVotesShowsShowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserVotesShowsShowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.votes.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserVotesShowsShowIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.votes
          .shows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserVotesShowsShowIdMutationKey() {
  return ['user', '/user/votes/shows/{show_id}', 'PUT'] as const
}

export function getPutUserVotesShowsShowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserVotesShowsShowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.votes.shows(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserVotesShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[1]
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
  const mutationDefaults = getPutUserVotesShowsShowIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUserVotesShowsShowIdMutationKey() {
  return ['user', '/user/votes/shows/{show_id}', 'DELETE'] as const
}

export function getDeleteUserVotesShowsShowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserVotesShowsShowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.votes.shows(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserVotesShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user.votes.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[1]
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
  const mutationDefaults = getDeleteUserVotesShowsShowIdMutationOptions<TError, TOnMutateResult>(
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
