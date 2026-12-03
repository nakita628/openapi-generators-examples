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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.poll.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.poll.post>[0]
          options?: Parameters<typeof client.auth.poll.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.start.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.start.post>[0]
          options?: Parameters<typeof client.auth.start.post>[1]
        },
        TOnMutateResult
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

export function getAuthValidateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validate.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthValidateQueryKey>
  >({
    queryKey: getAuthValidateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthValidate<
  TData = Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthValidate<
  TData = Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scrobble.episodes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scrobble.episodes.post>[0]
          options?: Parameters<typeof client.scrobble.episodes.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.scrobble.episodes>[0]) {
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
      const { data, error } = await client.scrobble.episodes(params).put(body, options)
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
  params: Parameters<typeof client.scrobble.episodes>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scrobble.shows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scrobble.shows.post>[0]
          options?: Parameters<typeof client.scrobble.shows.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.scrobble.shows>[0],
) {
  return ['scrobble', '/scrobble/shows/{show_id}', params] as const
}

export function getScrobbleShowsShowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrobble.shows>[0],
  options?: Parameters<ReturnType<typeof client.scrobble.shows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScrobbleShowsShowIdQueryKey>
  >({
    queryKey: getScrobbleShowsShowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scrobble
        .shows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.scrobble.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrobbleShowsShowIdQueryKey>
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
      ...getScrobbleShowsShowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScrobbleShowsShowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrobble.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrobbleShowsShowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrobble.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScrobbleShowsShowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserEpisodesQueryKey(options?: Parameters<typeof client.user.episodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/episodes', keyArgs] as const
}

export function getUserEpisodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.episodes.get>>['error'], null>,
>(options?: Parameters<typeof client.user.episodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserEpisodesQueryKey>
  >({
    queryKey: getUserEpisodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserEpisodes<
  TData = Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserEpisodesEpisodeIdQueryKey(
  params: Parameters<typeof client.user.episodes>[0],
) {
  return ['user', '/user/episodes/{episode_id}', params] as const
}

export function getUserEpisodesEpisodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.episodes>[0],
  options?: Parameters<ReturnType<typeof client.user.episodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserEpisodesEpisodeIdQueryKey>
  >({
    queryKey: getUserEpisodesEpisodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .episodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserEpisodesEpisodeIdQueryKey>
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
      ...getUserEpisodesEpisodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserEpisodesEpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserEpisodesEpisodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserEpisodesEpisodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.episodes>[0]) {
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
      const { data, error } = await client.user.episodes(params).put(body, options)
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
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.episodes>[0]) {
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
      const { data, error } = await client.user.episodes(params).delete(body, options)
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
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    mutation?: Omit<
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

export function getUserFollowsNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.networks.get>>['error'], null>,
>(options?: Parameters<typeof client.user.follows.networks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.follows.networks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsNetworksQueryKey>
  >({
    queryKey: getUserFollowsNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.follows.networks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserFollowsNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserFollowsNetworks<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.follows.networks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserFollowsNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserFollowsNetworksNetworkIdQueryKey(
  params: Parameters<typeof client.user.follows.networks>[0],
) {
  return ['user', '/user/follows/networks/{network_id}', params] as const
}

export function getUserFollowsNetworksNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: Parameters<ReturnType<typeof client.user.follows.networks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsNetworksNetworkIdQueryKey>
  >({
    queryKey: getUserFollowsNetworksNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows
        .networks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsNetworksNetworkIdQueryKey>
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
      ...getUserFollowsNetworksNetworkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserFollowsNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsNetworksNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserFollowsNetworksNetworkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.follows.networks>[0]) {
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
      const { data, error } = await client.user.follows.networks(params).put(body, options)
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
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.follows.networks>[0]) {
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
      const { data, error } = await client.user.follows.networks(params).delete(body, options)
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
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    mutation?: Omit<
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

export function getUserFollowsPeopleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.people.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.people.get>>['error'], null>,
>(options?: Parameters<typeof client.user.follows.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.follows.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsPeopleQueryKey>
  >({
    queryKey: getUserFollowsPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.follows.people.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserFollowsPeopleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserFollowsPeople<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.people.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.follows.people.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserFollowsPeopleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserFollowsPeoplePersonIdQueryKey(
  params: Parameters<typeof client.user.follows.people>[0],
) {
  return ['user', '/user/follows/people/{person_id}', params] as const
}

export function getUserFollowsPeoplePersonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.people>[0],
  options?: Parameters<ReturnType<typeof client.user.follows.people>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsPeoplePersonIdQueryKey>
  >({
    queryKey: getUserFollowsPeoplePersonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows
        .people(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsPeoplePersonIdQueryKey>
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
      ...getUserFollowsPeoplePersonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserFollowsPeoplePersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsPeoplePersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserFollowsPeoplePersonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.follows.people>[0]) {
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
      const { data, error } = await client.user.follows.people(params).put(body, options)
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
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.follows.people>[0]) {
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
      const { data, error } = await client.user.follows.people(params).delete(body, options)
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
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    mutation?: Omit<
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

export function getUserFollowsShowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.shows.get>>['error'], null>,
>(options?: Parameters<typeof client.user.follows.shows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsShowsQueryKey>
  >({
    queryKey: getUserFollowsShowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserFollowsShowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserFollowsShows<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserFollowsShowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserFollowsShowsShowIdQueryKey(
  params: Parameters<typeof client.user.follows.shows>[0],
) {
  return ['user', '/user/follows/shows/{show_id}', params] as const
}

export function getUserFollowsShowsShowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: Parameters<ReturnType<typeof client.user.follows.shows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsShowsShowIdQueryKey>
  >({
    queryKey: getUserFollowsShowsShowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows
        .shows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsShowsShowIdQueryKey>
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
      ...getUserFollowsShowsShowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserFollowsShowsShowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsShowsShowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserFollowsShowsShowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.follows.shows>[0]) {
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
      const { data, error } = await client.user.follows.shows(params).put(body, options)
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
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.follows.shows>[0]) {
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
      const { data, error } = await client.user.follows.shows(params).delete(body, options)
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
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    mutation?: Omit<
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

export function getUserFollowsWebchannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.webchannels.get>>['error'], null>,
>(options?: Parameters<typeof client.user.follows.webchannels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsWebchannelsQueryKey>
  >({
    queryKey: getUserFollowsWebchannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows.webchannels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsWebchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.webchannels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserFollowsWebchannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserFollowsWebchannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.webchannels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsWebchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.follows.webchannels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserFollowsWebchannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserFollowsWebchannelsWebchannelIdQueryKey(
  params: Parameters<typeof client.user.follows.webchannels>[0],
) {
  return ['user', '/user/follows/webchannels/{webchannel_id}', params] as const
}

export function getUserFollowsWebchannelsWebchannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserFollowsWebchannelsWebchannelIdQueryKey>
  >({
    queryKey: getUserFollowsWebchannelsWebchannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.follows
        .webchannels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsWebchannelsWebchannelIdQueryKey>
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
      ...getUserFollowsWebchannelsWebchannelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserFollowsWebchannelsWebchannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFollowsWebchannelsWebchannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserFollowsWebchannelsWebchannelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.follows.webchannels>[0]) {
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
      const { data, error } = await client.user.follows.webchannels(params).put(body, options)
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
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.follows.webchannels>[0]) {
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
      const { data, error } = await client.user.follows.webchannels(params).delete(body, options)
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
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    mutation?: Omit<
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

export function getUserTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.user.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserTagsQueryKey>
  >({
    queryKey: getUserTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserTags<
  TData = Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserTags<
  TData = Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.tags.post>[0]
          options?: Parameters<typeof client.user.tags.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.user.tags>[0]) {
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
      const { data, error } = await client.user.tags(params).delete(body, options)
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
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.tags>[0]) {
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
      const { data, error } = await client.user.tags(params).patch(body, options)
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
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.user.tags>[0],
  options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/tags/{tag_id}/shows', params, keyArgs] as const
}

export function getUserTagsTagIdShowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserTagsTagIdShowsQueryKey>
  >({
    queryKey: getUserTagsTagIdShowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .tags(params)
        .shows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTagsTagIdShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserTagsTagIdShowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserTagsTagIdShows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTagsTagIdShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserTagsTagIdShowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.user.tags>[0],
  params2: Parameters<ReturnType<typeof client.user.tags>['shows']>[0],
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
      const { data, error } = await client.user.tags(params).shows(params2).put(body, options)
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
  params: Parameters<typeof client.user.tags>[0],
  params2: Parameters<ReturnType<typeof client.user.tags>['shows']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.user.tags>[0],
  params2: Parameters<ReturnType<typeof client.user.tags>['shows']>[0],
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
      const { data, error } = await client.user.tags(params).shows(params2).delete(body, options)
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
  params: Parameters<typeof client.user.tags>[0],
  params2: Parameters<ReturnType<typeof client.user.tags>['shows']>[0],
  options?: {
    mutation?: Omit<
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

export function getUserVotesEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.episodes.get>>['error'], null>,
>(options?: Parameters<typeof client.user.votes.episodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.votes.episodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserVotesEpisodesQueryKey>
  >({
    queryKey: getUserVotesEpisodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.votes.episodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.votes.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserVotesEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserVotesEpisodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.episodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.votes.episodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.votes.episodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserVotesEpisodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserVotesEpisodesEpisodeIdQueryKey(
  params: Parameters<typeof client.user.votes.episodes>[0],
) {
  return ['user', '/user/votes/episodes/{episode_id}', params] as const
}

export function getUserVotesEpisodesEpisodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: Parameters<ReturnType<typeof client.user.votes.episodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserVotesEpisodesEpisodeIdQueryKey>
  >({
    queryKey: getUserVotesEpisodesEpisodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.votes
        .episodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesEpisodesEpisodeIdQueryKey>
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
      ...getUserVotesEpisodesEpisodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserVotesEpisodesEpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesEpisodesEpisodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.votes.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserVotesEpisodesEpisodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.votes.episodes>[0]) {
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
      const { data, error } = await client.user.votes.episodes(params).put(body, options)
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
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.votes.episodes>[0]) {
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
      const { data, error } = await client.user.votes.episodes(params).delete(body, options)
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
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    mutation?: Omit<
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

export function getUserVotesShowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.shows.get>>['error'], null>,
>(options?: Parameters<typeof client.user.votes.shows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserVotesShowsQueryKey>
  >({
    queryKey: getUserVotesShowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.votes.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserVotesShows<
  TData = Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.votes.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserVotesShowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserVotesShows<
  TData = Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.votes.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserVotesShowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserVotesShowsShowIdQueryKey(
  params: Parameters<typeof client.user.votes.shows>[0],
) {
  return ['user', '/user/votes/shows/{show_id}', params] as const
}

export function getUserVotesShowsShowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: Parameters<ReturnType<typeof client.user.votes.shows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserVotesShowsShowIdQueryKey>
  >({
    queryKey: getUserVotesShowsShowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.votes
        .shows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesShowsShowIdQueryKey>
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
      ...getUserVotesShowsShowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserVotesShowsShowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserVotesShowsShowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.votes.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserVotesShowsShowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.user.votes.shows>[0]) {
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
      const { data, error } = await client.user.votes.shows(params).put(body, options)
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
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.user.votes.shows>[0]) {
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
      const { data, error } = await client.user.votes.shows(params).delete(body, options)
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
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    mutation?: Omit<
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
