import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getConnectKey() {
  return ['connect'] as const
}

export function getLikesKey() {
  return ['likes'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getPlaylistsKey() {
  return ['playlists'] as const
}

export function getRepostsKey() {
  return ['reposts'] as const
}

export function getResolveKey() {
  return ['resolve'] as const
}

export function getTracksKey() {
  return ['tracks'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getConnectQueryKey(options: Parameters<typeof client.connect.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connect', '/connect', keyArgs] as const
}

export function getConnectQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.get>>['error'], null>,
>(options: Parameters<typeof client.connect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectQueryKey>
  >({
    queryKey: getConnectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connect.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConnect<
  TData = Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.connect.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConnectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connect.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConnectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLikesPlaylistsPlaylistIdMutationKey() {
  return ['likes', '/likes/playlists/{playlist_id}', 'POST'] as const
}

export function getPostLikesPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.likes.playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.likes.playlists>['post']>[0]
      options?: Parameters<ReturnType<typeof client.likes.playlists>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLikesPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.likes.playlists(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLikesPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.likes.playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.likes.playlists>['post']>[0]
            options?: Parameters<ReturnType<typeof client.likes.playlists>['post']>[1]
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
    const mutationDefaults = getPostLikesPlaylistsPlaylistIdMutationOptions<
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

export function getDeleteLikesPlaylistsPlaylistIdMutationKey() {
  return ['likes', '/likes/playlists/{playlist_id}', 'DELETE'] as const
}

export function getDeleteLikesPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.likes.playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.likes.playlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.likes.playlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLikesPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.likes.playlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLikesPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.likes.playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.likes.playlists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.likes.playlists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.likes.playlists>['delete']>[1]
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
    const mutationDefaults = getDeleteLikesPlaylistsPlaylistIdMutationOptions<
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

export function getPostLikesTracksTrackIdMutationKey() {
  return ['likes', '/likes/tracks/{track_id}', 'POST'] as const
}

export function getPostLikesTracksTrackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.likes.tracks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.likes.tracks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.likes.tracks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLikesTracksTrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.likes.tracks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLikesTracksTrackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.likes.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.likes.tracks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.likes.tracks>['post']>[1]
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
    const mutationDefaults = getPostLikesTracksTrackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLikesTracksTrackIdMutationKey() {
  return ['likes', '/likes/tracks/{track_id}', 'DELETE'] as const
}

export function getDeleteLikesTracksTrackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.likes.tracks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.likes.tracks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.likes.tracks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLikesTracksTrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.likes.tracks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLikesTracksTrackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.likes.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.likes.tracks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.likes.tracks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.likes.tracks>['delete']>[1]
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
    const mutationDefaults = getDeleteLikesTracksTrackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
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
  options?: () => {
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
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeActivitiesQueryKey(options?: Parameters<typeof client.me.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/activities', keyArgs] as const
}

export function getMeActivitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.me.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeActivitiesQueryKey>
  >({
    queryKey: getMeActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeActivities<
  TData = Extract<Awaited<ReturnType<typeof client.me.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.activities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeActivitiesAllOwnQueryKey(
  options?: Parameters<typeof client.me.activities.all.own.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/activities/all/own', keyArgs] as const
}

export function getMeActivitiesAllOwnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.activities.all.own.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.activities.all.own.get>>['error'], null>,
>(options?: Parameters<typeof client.me.activities.all.own.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.activities.all.own.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeActivitiesAllOwnQueryKey>
  >({
    queryKey: getMeActivitiesAllOwnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.activities.all.own.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeActivitiesAllOwn<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.activities.all.own.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.activities.all.own.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.activities.all.own.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeActivitiesAllOwnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.activities.all.own.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeActivitiesAllOwnQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeActivitiesTracksQueryKey(
  options?: Parameters<typeof client.me.activities.tracks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/activities/tracks', keyArgs] as const
}

export function getMeActivitiesTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.activities.tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.activities.tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.me.activities.tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.activities.tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeActivitiesTracksQueryKey>
  >({
    queryKey: getMeActivitiesTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.activities.tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeActivitiesTracks<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.activities.tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.activities.tracks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.activities.tracks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeActivitiesTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.activities.tracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeActivitiesTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeConnectionsQueryKey(
  options?: Parameters<typeof client.me.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/connections', keyArgs] as const
}

export function getMeConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.me.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeConnectionsQueryKey>
  >({
    queryKey: getMeConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeConnections<
  TData = Extract<Awaited<ReturnType<typeof client.me.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.me.connections>[0],
) {
  return ['me', '/me/connections/{connection_id}', params] as const
}

export function getMeConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.connections>[0],
  options?: Parameters<ReturnType<typeof client.me.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeConnectionsConnectionIdQueryKey>
  >({
    queryKey: getMeConnectionsConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.connections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.connections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeConnectionsConnectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.connections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeConnectionsConnectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMeFavoritesIdsQueryKey(
  options?: Parameters<typeof client.me.favorites.ids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/favorites/ids', keyArgs] as const
}

export function getMeFavoritesIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.me.favorites.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.favorites.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFavoritesIdsQueryKey>
  >({
    queryKey: getMeFavoritesIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.favorites.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFavoritesIds<
  TData = Extract<Awaited<ReturnType<typeof client.me.favorites.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.favorites.ids.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.favorites.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFavoritesIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.favorites.ids.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFavoritesIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeFollowersQueryKey(options?: Parameters<typeof client.me.followers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/followers', keyArgs] as const
}

export function getMeFollowersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followers.get>>['error'], null>,
>(options?: Parameters<typeof client.me.followers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowersQueryKey>
  >({
    queryKey: getMeFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowers<
  TData = Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.followers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.followers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFollowersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeFollowersFollowerIdQueryKey(
  params: Parameters<typeof client.me.followers>[0],
) {
  return ['me', '/me/followers/{follower_id}', params] as const
}

export function getMeFollowersFollowerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.followers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.followers>[0],
  options?: Parameters<ReturnType<typeof client.me.followers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.followers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowersFollowerIdQueryKey>
  >({
    queryKey: getMeFollowersFollowerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .followers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowersFollowerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.followers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.followers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.followers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowersFollowerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.followers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeFollowersFollowerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMeFollowingsQueryKey(options?: Parameters<typeof client.me.followings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/followings', keyArgs] as const
}

export function getMeFollowingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.followings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followings.get>>['error'], null>,
>(options?: Parameters<typeof client.me.followings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.followings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowingsQueryKey>
  >({
    queryKey: getMeFollowingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.followings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowings<
  TData = Extract<Awaited<ReturnType<typeof client.me.followings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.followings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.followings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFollowingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeFollowingsTracksQueryKey(
  options?: Parameters<typeof client.me.followings.tracks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/followings/tracks', keyArgs] as const
}

export function getMeFollowingsTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.followings.tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followings.tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.me.followings.tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.followings.tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowingsTracksQueryKey>
  >({
    queryKey: getMeFollowingsTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.followings.tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowingsTracks<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.followings.tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.followings.tracks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.followings.tracks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowingsTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.followings.tracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeFollowingsTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeFollowingsUserIdQueryKey(params: Parameters<typeof client.me.followings>[0]) {
  return ['me', '/me/followings/{user_id}', params] as const
}

export function getMeFollowingsUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.followings>[0],
  options?: Parameters<ReturnType<typeof client.me.followings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.followings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeFollowingsUserIdQueryKey>
  >({
    queryKey: getMeFollowingsUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .followings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeFollowingsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.followings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.followings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeFollowingsUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.followings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMeFollowingsUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutMeFollowingsUserIdMutationKey() {
  return ['me', '/me/followings/{user_id}', 'PUT'] as const
}

export function getPutMeFollowingsUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.followings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.followings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.followings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.followings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeFollowingsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.followings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeFollowingsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.followings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.followings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.followings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.me.followings>['put']>[1]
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
    const mutationDefaults = getPutMeFollowingsUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMeFollowingsUserIdMutationKey() {
  return ['me', '/me/followings/{user_id}', 'DELETE'] as const
}

export function getDeleteMeFollowingsUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.followings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.followings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.followings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.followings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeFollowingsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.followings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMeFollowingsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.followings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.me.followings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.followings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.me.followings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.followings>['delete']>[1]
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
    const mutationDefaults = getDeleteMeFollowingsUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeLikesTracksQueryKey(
  options?: Parameters<typeof client.me.likes.tracks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/likes/tracks', keyArgs] as const
}

export function getMeLikesTracksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.likes.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.likes.tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.me.likes.tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.likes.tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeLikesTracksQueryKey>
  >({
    queryKey: getMeLikesTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.likes.tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeLikesTracks<
  TData = Extract<Awaited<ReturnType<typeof client.me.likes.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.likes.tracks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.likes.tracks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeLikesTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.likes.tracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeLikesTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMePlaylistsQueryKey(options?: Parameters<typeof client.me.playlists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/playlists', keyArgs] as const
}

export function getMePlaylistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.playlists.get>>['error'], null>,
>(options?: Parameters<typeof client.me.playlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.playlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePlaylistsQueryKey>
  >({
    queryKey: getMePlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.playlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMePlaylists<
  TData = Extract<Awaited<ReturnType<typeof client.me.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.playlists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.playlists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMePlaylistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.playlists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePlaylistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMePlaylistsPlaylistIdQueryKey(
  params: Parameters<typeof client.me.playlists>[0],
) {
  return ['me', '/me/playlists/{playlist_id}', params] as const
}

export function getMePlaylistsPlaylistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.playlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.playlists>[0],
  options?: Parameters<ReturnType<typeof client.me.playlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.playlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMePlaylistsPlaylistIdQueryKey>
  >({
    queryKey: getMePlaylistsPlaylistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .playlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMePlaylistsPlaylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.playlists>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.me.playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.playlists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePlaylistsPlaylistIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.playlists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMePlaylistsPlaylistIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMeTracksQueryKey(options?: Parameters<typeof client.me.tracks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me/tracks', keyArgs] as const
}

export function getMeTracksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.me.tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeTracksQueryKey>
  >({
    queryKey: getMeTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeTracks<
  TData = Extract<Awaited<ReturnType<typeof client.me.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.tracks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.tracks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.tracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeTracksTrackIdQueryKey(params: Parameters<typeof client.me.tracks>[0]) {
  return ['me', '/me/tracks/{track_id}', params] as const
}

export function getMeTracksTrackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.tracks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.me.tracks>[0],
  options?: Parameters<ReturnType<typeof client.me.tracks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.tracks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeTracksTrackIdQueryKey>
  >({
    queryKey: getMeTracksTrackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .tracks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMeTracksTrackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.me.tracks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.me.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.tracks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMeTracksTrackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.tracks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeTracksTrackIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostOauth2TokenMutationKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function getPostOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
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
    const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPlaylistsQueryKey(options: Parameters<typeof client.playlists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists', keyArgs] as const
}

export function getPlaylistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(options: Parameters<typeof client.playlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsQueryKey>
  >({
    queryKey: getPlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.playlists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylists<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.playlists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlaylistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPlaylistsMutationKey() {
  return ['playlists', '/playlists', 'POST'] as const
}

export function getPostPlaylistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.playlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.playlists.post>[0]
      options?: Parameters<typeof client.playlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaylistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.playlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaylists<
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.playlists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.playlists.post>[0]
            options?: Parameters<typeof client.playlists.post>[1]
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
    const mutationDefaults = getPostPlaylistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdQueryKey(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists/{playlist_id}', params, keyArgs] as const
}

export function getPlaylistsPlaylistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .playlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.playlists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsPlaylistIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutPlaylistsPlaylistIdMutationKey() {
  return ['playlists', '/playlists/{playlist_id}', 'PUT'] as const
}

export function getPutPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.playlists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.playlists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.playlists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPlaylistsPlaylistId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.playlists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.playlists>['put']>[1]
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
    const mutationDefaults = getPutPlaylistsPlaylistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePlaylistsPlaylistIdMutationKey() {
  return ['playlists', '/playlists/{playlist_id}', 'DELETE'] as const
}

export function getDeletePlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.playlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.playlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.playlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.playlists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.playlists>['delete']>[1]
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
    const mutationDefaults = getDeletePlaylistsPlaylistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdRepostersQueryKey(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['reposters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists/{playlist_id}/reposters', params, keyArgs] as const
}

export function getPlaylistsPlaylistIdRepostersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['reposters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['reposters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['reposters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['reposters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdRepostersQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdRepostersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .playlists(params)
        .reposters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistIdReposters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['reposters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['reposters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['reposters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdRepostersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.playlists>['reposters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsPlaylistIdRepostersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdTracksQueryKey(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['tracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists/{playlist_id}/tracks', params, keyArgs] as const
}

export function getPlaylistsPlaylistIdTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['tracks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['tracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdTracksQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdTracksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .playlists(params)
        .tracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistIdTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['tracks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['tracks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.playlists>['tracks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsPlaylistIdTracksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRepostsPlaylistsPlaylistIdMutationKey() {
  return ['reposts', '/reposts/playlists/{playlist_id}', 'POST'] as const
}

export function getPostRepostsPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reposts.playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reposts.playlists>['post']>[0]
      options?: Parameters<ReturnType<typeof client.reposts.playlists>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepostsPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reposts.playlists(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRepostsPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.reposts.playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reposts.playlists>['post']>[0]
            options?: Parameters<ReturnType<typeof client.reposts.playlists>['post']>[1]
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
    const mutationDefaults = getPostRepostsPlaylistsPlaylistIdMutationOptions<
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

export function getDeleteRepostsPlaylistsPlaylistIdMutationKey() {
  return ['reposts', '/reposts/playlists/{playlist_id}', 'DELETE'] as const
}

export function getDeleteRepostsPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reposts.playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reposts.playlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reposts.playlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepostsPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reposts.playlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRepostsPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.reposts.playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reposts.playlists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reposts.playlists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reposts.playlists>['delete']>[1]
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
    const mutationDefaults = getDeleteRepostsPlaylistsPlaylistIdMutationOptions<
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

export function getPostRepostsTracksTrackIdMutationKey() {
  return ['reposts', '/reposts/tracks/{track_id}', 'POST'] as const
}

export function getPostRepostsTracksTrackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reposts.tracks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reposts.tracks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.reposts.tracks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepostsTracksTrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reposts.tracks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRepostsTracksTrackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.reposts.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reposts.tracks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.reposts.tracks>['post']>[1]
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
    const mutationDefaults = getPostRepostsTracksTrackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRepostsTracksTrackIdMutationKey() {
  return ['reposts', '/reposts/tracks/{track_id}', 'DELETE'] as const
}

export function getDeleteRepostsTracksTrackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reposts.tracks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reposts.tracks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reposts.tracks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepostsTracksTrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reposts.tracks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRepostsTracksTrackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.reposts.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reposts.tracks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reposts.tracks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reposts.tracks>['delete']>[1]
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
    const mutationDefaults = getDeleteRepostsTracksTrackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getResolveQueryKey(options: Parameters<typeof client.resolve.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resolve', '/resolve', keyArgs] as const
}

export function getResolveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resolve.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resolve.get>>['error'], null>,
>(options: Parameters<typeof client.resolve.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resolve.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResolveQueryKey>
  >({
    queryKey: getResolveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resolve.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createResolve<
  TData = Extract<Awaited<ReturnType<typeof client.resolve.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resolve.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.resolve.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getResolveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resolve.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getResolveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTracksQueryKey(options: Parameters<typeof client.tracks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks', keyArgs] as const
}

export function getTracksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.get>>['error'], null>,
>(options: Parameters<typeof client.tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTracksQueryKey>
  >({
    queryKey: getTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTracks<
  TData = Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTracksMutationKey() {
  return ['tracks', '/tracks', 'POST'] as const
}

export function getPostTracksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tracks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tracks.post>[0]
      options?: Parameters<typeof client.tracks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTracksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTracks<
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tracks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tracks.post>[0]
            options?: Parameters<typeof client.tracks.post>[1]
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
    const mutationDefaults = getPostTracksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTracksTrackIdQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{track_id}', params, keyArgs] as const
}

export function getTracksTrackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTracksTrackIdQueryKey>
  >({
    queryKey: getTracksTrackIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksTrackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksTrackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTracksTrackIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTracksTrackIdMutationKey() {
  return ['tracks', '/tracks/{track_id}', 'PUT'] as const
}

export function getPutTracksTrackIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tracks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tracks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTracksTrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTracksTrackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tracks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tracks>['put']>[1]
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
    const mutationDefaults = getPutTracksTrackIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTracksTrackIdMutationKey() {
  return ['tracks', '/tracks/{track_id}', 'DELETE'] as const
}

export function getDeleteTracksTrackIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tracks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tracks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTracksTrackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTracksTrackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tracks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tracks>['delete']>[1]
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
    const mutationDefaults = getDeleteTracksTrackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTracksTrackIdCommentsQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{track_id}/comments', params, keyArgs] as const
}

export function getTracksTrackIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTracksTrackIdCommentsQueryKey>
  >({
    queryKey: getTracksTrackIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksTrackIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksTrackIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTracksTrackIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTracksTrackIdCommentsMutationKey() {
  return ['tracks', '/tracks/{track_id}/comments', 'POST'] as const
}

export function getPostTracksTrackIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracks>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tracks>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTracksTrackIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracks(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTracksTrackIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tracks>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tracks>['comments']['post']>[1]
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
    const mutationDefaults = getPostTracksTrackIdCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTracksTrackIdFavoritersQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['favoriters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{track_id}/favoriters', params, keyArgs] as const
}

export function getTracksTrackIdFavoritersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['favoriters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['favoriters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['favoriters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['favoriters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTracksTrackIdFavoritersQueryKey>
  >({
    queryKey: getTracksTrackIdFavoritersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .favoriters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksTrackIdFavoriters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['favoriters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['favoriters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['favoriters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksTrackIdFavoritersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['favoriters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTracksTrackIdFavoritersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTracksTrackIdRelatedQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{track_id}/related', params, keyArgs] as const
}

export function getTracksTrackIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTracksTrackIdRelatedQueryKey>
  >({
    queryKey: getTracksTrackIdRelatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksTrackIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksTrackIdRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTracksTrackIdRelatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTracksTrackIdRepostersQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['reposters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{track_id}/reposters', params, keyArgs] as const
}

export function getTracksTrackIdRepostersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['reposters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['reposters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['reposters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['reposters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTracksTrackIdRepostersQueryKey>
  >({
    queryKey: getTracksTrackIdRepostersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .reposters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksTrackIdReposters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['reposters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['reposters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['reposters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksTrackIdRepostersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['reposters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTracksTrackIdRepostersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTracksTrackIdStreamsQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['streams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{track_id}/streams', params, keyArgs] as const
}

export function getTracksTrackIdStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['streams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['streams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracks>['streams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTracksTrackIdStreamsQueryKey>
  >({
    queryKey: getTracksTrackIdStreamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .streams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksTrackIdStreams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['streams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['streams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksTrackIdStreamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['streams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTracksTrackIdStreamsQueryOptions<TData, TError>(params(), clientOptions),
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

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdCommentsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/comments', params, keyArgs] as const
}

export function getUsersUserIdCommentsQueryOptions<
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
  options?: Parameters<ReturnType<typeof client.users>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCommentsQueryKey>
  >({
    queryKey: getUsersUserIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdComments<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdFavoritesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/favorites', params, keyArgs] as const
}

export function getUsersUserIdFavoritesQueryOptions<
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
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFavoritesQueryKey>
  >({
    queryKey: getUsersUserIdFavoritesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .favorites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFavorites<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFavoritesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFavoritesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdFollowersQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/followers', params, keyArgs] as const
}

export function getUsersUserIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFollowersQueryKey>
  >({
    queryKey: getUsersUserIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFollowersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdFollowingsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/followings', params, keyArgs] as const
}

export function getUsersUserIdFollowingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['followings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFollowingsQueryKey>
  >({
    queryKey: getUsersUserIdFollowingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .followings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFollowings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['followings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFollowingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFollowingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdFollowingsFollowingIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['followings']>[0],
) {
  return ['users', '/users/{user_id}/followings/{following_id}', params, params2] as const
}

export function getUsersUserIdFollowingsFollowingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['followings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['followings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['followings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['followings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['followings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdFollowingsFollowingIdQueryKey>
  >({
    queryKey: getUsersUserIdFollowingsFollowingIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .followings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdFollowingsFollowingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['followings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['followings']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['followings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['followings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdFollowingsFollowingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['followings']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdFollowingsFollowingIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdLikesTracksQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['tracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/likes/tracks', params, keyArgs] as const
}

export function getUsersUserIdLikesTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['tracks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['likes']['tracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdLikesTracksQueryKey>
  >({
    queryKey: getUsersUserIdLikesTracksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .likes.tracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdLikesTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['tracks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['likes']['tracks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdLikesTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['likes']['tracks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdLikesTracksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPlaylistsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/playlists', params, keyArgs] as const
}

export function getUsersUserIdPlaylistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['playlists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['playlists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['playlists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPlaylistsQueryKey>
  >({
    queryKey: getUsersUserIdPlaylistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .playlists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPlaylists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['playlists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['playlists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPlaylistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['playlists']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPlaylistsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdTracksQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['tracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/tracks', params, keyArgs] as const
}

export function getUsersUserIdTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['tracks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTracksQueryKey>
  >({
    queryKey: getUsersUserIdTracksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tracks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tracks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['tracks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdTracksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdWebProfilesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['web-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/web-profiles', params, keyArgs] as const
}

export function getUsersUserIdWebProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['web-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['web-profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['web-profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['web-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdWebProfilesQueryKey>
  >({
    queryKey: getUsersUserIdWebProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['web-profiles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdWebProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['web-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['web-profiles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['web-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdWebProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['web-profiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdWebProfilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
