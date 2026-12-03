import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAlbumsKey() {
  return ['Albums'] as const
}

export function getArtistsKey() {
  return ['Artists'] as const
}

export function getAudioKey() {
  return ['Audio'] as const
}

export function getAuthKey() {
  return ['Auth'] as const
}

export function getBackupKey() {
  return ['Backup'] as const
}

export function getBrandingKey() {
  return ['Branding'] as const
}

export function getChannelsKey() {
  return ['Channels'] as const
}

export function getClientLogKey() {
  return ['ClientLog'] as const
}

export function getCollectionsKey() {
  return ['Collections'] as const
}

export function getDevicesKey() {
  return ['Devices'] as const
}

export function getDisplayPreferencesKey() {
  return ['DisplayPreferences'] as const
}

export function getEnvironmentKey() {
  return ['Environment'] as const
}

export function getFallbackFontKey() {
  return ['FallbackFont'] as const
}

export function getGenresKey() {
  return ['Genres'] as const
}

export function getGetUtcTimeKey() {
  return ['GetUtcTime'] as const
}

export function getItemsKey() {
  return ['Items'] as const
}

export function getLibrariesKey() {
  return ['Libraries'] as const
}

export function getLibraryKey() {
  return ['Library'] as const
}

export function getLiveStreamsKey() {
  return ['LiveStreams'] as const
}

export function getLiveTvKey() {
  return ['LiveTv'] as const
}

export function getLocalizationKey() {
  return ['Localization'] as const
}

export function getMediaSegmentsKey() {
  return ['MediaSegments'] as const
}

export function getMoviesKey() {
  return ['Movies'] as const
}

export function getMusicGenresKey() {
  return ['MusicGenres'] as const
}

export function getPackagesKey() {
  return ['Packages'] as const
}

export function getPersonsKey() {
  return ['Persons'] as const
}

export function getPlaybackKey() {
  return ['Playback'] as const
}

export function getPlaylistsKey() {
  return ['Playlists'] as const
}

export function getPluginsKey() {
  return ['Plugins'] as const
}

export function getProvidersKey() {
  return ['Providers'] as const
}

export function getQuickConnectKey() {
  return ['QuickConnect'] as const
}

export function getRepositoriesKey() {
  return ['Repositories'] as const
}

export function getScheduledTasksKey() {
  return ['ScheduledTasks'] as const
}

export function getSearchKey() {
  return ['Search'] as const
}

export function getSessionsKey() {
  return ['Sessions'] as const
}

export function getShowsKey() {
  return ['Shows'] as const
}

export function getSongsKey() {
  return ['Songs'] as const
}

export function getStartupKey() {
  return ['Startup'] as const
}

export function getStudiosKey() {
  return ['Studios'] as const
}

export function getSyncPlayKey() {
  return ['SyncPlay'] as const
}

export function getSystemKey() {
  return ['System'] as const
}

export function getTrailersKey() {
  return ['Trailers'] as const
}

export function getUserFavoriteItemsKey() {
  return ['UserFavoriteItems'] as const
}

export function getUserImageKey() {
  return ['UserImage'] as const
}

export function getUserItemsKey() {
  return ['UserItems'] as const
}

export function getUserPlayedItemsKey() {
  return ['UserPlayedItems'] as const
}

export function getUserViewsKey() {
  return ['UserViews'] as const
}

export function getUsersKey() {
  return ['Users'] as const
}

export function getVideosKey() {
  return ['Videos'] as const
}

export function getYearsKey() {
  return ['Years'] as const
}

export function getWebKey() {
  return ['web'] as const
}

export function getSystemActivityLogEntriesQueryKey(
  options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['System', '/System/ActivityLog/Entries', keyArgs] as const
}

export function getSystemActivityLogEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemActivityLogEntriesQueryKey>
  >({
    queryKey: getSystemActivityLogEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.ActivityLog.Entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemActivityLogEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemActivityLogEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemActivityLogEntriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthKeysQueryKey() {
  return ['Auth', '/Auth/Keys'] as const
}

export function getAuthKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.get>>['error'], null>,
>(options?: Parameters<typeof client.Auth.Keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthKeysQueryKey>
  >({
    queryKey: getAuthKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Auth.Keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthKeys<
  TData = Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Auth.Keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAuthKeysMutationKey() {
  return ['Auth', '/Auth/Keys', 'POST'] as const
}

export function getPostAuthKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Auth.Keys.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Auth.Keys.post>[0]
      options: Parameters<typeof client.Auth.Keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Auth.Keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Auth.Keys.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Auth.Keys.post>[0]
            options: Parameters<typeof client.Auth.Keys.post>[1]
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
    const mutationDefaults = getPostAuthKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAuthKeysKeyMutationKey() {
  return ['Auth', '/Auth/Keys/{key}', 'DELETE'] as const
}

export function getDeleteAuthKeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Auth.Keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Auth.Keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Auth.Keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[1]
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
    const mutationDefaults = getDeleteAuthKeysKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getArtistsQueryKey(options?: Parameters<typeof client.Artists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists', keyArgs] as const
}

export function getArtistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.get>>['error'], null>,
>(options?: Parameters<typeof client.Artists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArtistsQueryKey>
  >({
    queryKey: getArtistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Artists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createArtists<
  TData = Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArtistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Artists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArtistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getArtistsNameQueryKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{name}', params, keyArgs] as const
}

export function getArtistsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArtistsNameQueryKey>
  >({
    queryKey: getArtistsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Artists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArtistsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Artists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArtistsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Artists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArtistsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getArtistsAlbumArtistsQueryKey(
  options?: Parameters<typeof client.Artists.AlbumArtists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/AlbumArtists', keyArgs] as const
}

export function getArtistsAlbumArtistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>['error'], null>,
>(options?: Parameters<typeof client.Artists.AlbumArtists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArtistsAlbumArtistsQueryKey>
  >({
    queryKey: getArtistsAlbumArtistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Artists.AlbumArtists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createArtistsAlbumArtists<
  TData = Extract<
    Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArtistsAlbumArtistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Artists.AlbumArtists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArtistsAlbumArtistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAudioItemIdStreamQueryKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/stream', params, keyArgs] as const
}

export function getAudioItemIdStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdStreamQueryKey>
  >({
    queryKey: getAudioItemIdStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudioItemIdStreamQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getHeadAudioItemIdStreamQueryKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/stream', params, keyArgs] as const
}

export function getHeadAudioItemIdStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadAudioItemIdStreamQueryKey>
  >({
    queryKey: getHeadAudioItemIdStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .stream.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadAudioItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadAudioItemIdStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadAudioItemIdStreamQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBackupQueryKey() {
  return ['Backup', '/Backup'] as const
}

export function getBackupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Backup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.get>>['error'], null>,
>(options?: Parameters<typeof client.Backup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Backup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupQueryKey>
  >({
    queryKey: getBackupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBackup<
  TData = Extract<Awaited<ReturnType<typeof client.Backup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Backup.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBackupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Backup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBackupCreateMutationKey() {
  return ['Backup', '/Backup/Create', 'POST'] as const
}

export function getPostBackupCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.Create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Backup.Create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Backup.Create.post>[0]
      options?: Parameters<typeof client.Backup.Create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Backup.Create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBackupCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.Create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Backup.Create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Backup.Create.post>[0]
            options?: Parameters<typeof client.Backup.Create.post>[1]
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
    const mutationDefaults = getPostBackupCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBackupManifestQueryKey(
  options: Parameters<typeof client.Backup.Manifest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Backup', '/Backup/Manifest', keyArgs] as const
}

export function getBackupManifestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Backup.Manifest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.Manifest.get>>['error'], null>,
>(options: Parameters<typeof client.Backup.Manifest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Backup.Manifest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupManifestQueryKey>
  >({
    queryKey: getBackupManifestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Backup.Manifest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBackupManifest<
  TData = Extract<Awaited<ReturnType<typeof client.Backup.Manifest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.Manifest.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Backup.Manifest.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBackupManifestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Backup.Manifest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBackupManifestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBackupRestoreMutationKey() {
  return ['Backup', '/Backup/Restore', 'POST'] as const
}

export function getPostBackupRestoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.Restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Backup.Restore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Backup.Restore.post>[0]
      options?: Parameters<typeof client.Backup.Restore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Backup.Restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBackupRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.Backup.Restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Backup.Restore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Backup.Restore.post>[0]
            options?: Parameters<typeof client.Backup.Restore.post>[1]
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
    const mutationDefaults = getPostBackupRestoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBrandingConfigurationQueryKey() {
  return ['Branding', '/Branding/Configuration'] as const
}

export function getBrandingConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Configuration.get>>['error'], null>,
>(options?: Parameters<typeof client.Branding.Configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Branding.Configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingConfigurationQueryKey>
  >({
    queryKey: getBrandingConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Branding.Configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBrandingConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Configuration.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBrandingConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Branding.Configuration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandingConfigurationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBrandingCssQueryKey() {
  return ['Branding', '/Branding/Css'] as const
}

export function getBrandingCssQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Css.get>>['error'], null>,
>(options?: Parameters<typeof client.Branding.Css.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingCssQueryKey>
  >({
    queryKey: getBrandingCssQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Branding.Css.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBrandingCss<
  TData = Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Css.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBrandingCssQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Branding.Css.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandingCssQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBrandingCssCssQueryKey() {
  return ['Branding', '/Branding/Css.css'] as const
}

export function getBrandingCssCssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.Branding)['Css.css']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingCssCssQueryKey>
  >({
    queryKey: getBrandingCssCssQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Branding['Css.css'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBrandingCssCss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBrandingCssCssQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.Branding)['Css.css']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandingCssCssQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChannelsQueryKey(options?: Parameters<typeof client.Channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.get>>['error'], null>,
>(options?: Parameters<typeof client.Channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChannels<
  TData = Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChannelsChannelIdFeaturesQueryKey(
  params: Parameters<typeof client.Channels>[0],
) {
  return ['Channels', '/Channels/{channelId}/Features', params] as const
}

export function getChannelsChannelIdFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Channels>[0],
  options?: Parameters<ReturnType<typeof client.Channels>['Features']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdFeaturesQueryKey>
  >({
    queryKey: getChannelsChannelIdFeaturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Channels(params)
        .Features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Channels>['Features']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdFeaturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsChannelIdItemsQueryKey(
  params: Parameters<typeof client.Channels>[0],
  options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels/{channelId}/Items', params, keyArgs] as const
}

export function getChannelsChannelIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Channels>[0],
  options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdItemsQueryKey>
  >({
    queryKey: getChannelsChannelIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Channels(params)
        .Items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChannelsFeaturesQueryKey() {
  return ['Channels', '/Channels/Features'] as const
}

export function getChannelsFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Channels.Features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Features.get>>['error'], null>,
>(options?: Parameters<typeof client.Channels.Features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Channels.Features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsFeaturesQueryKey>
  >({
    queryKey: getChannelsFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Channels.Features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsFeatures<
  TData = Extract<
    Awaited<ReturnType<typeof client.Channels.Features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Features.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Channels.Features.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Channels.Features.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelsFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChannelsItemsLatestQueryKey(
  options?: Parameters<typeof client.Channels.Items.Latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels/Items/Latest', keyArgs] as const
}

export function getChannelsItemsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>['error'], null>,
>(options?: Parameters<typeof client.Channels.Items.Latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsItemsLatestQueryKey>
  >({
    queryKey: getChannelsItemsLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Channels.Items.Latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsItemsLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsItemsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Channels.Items.Latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelsItemsLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostClientLogDocumentMutationKey() {
  return ['ClientLog', '/ClientLog/Document', 'POST'] as const
}

export function getPostClientLogDocumentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ClientLog.Document.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ClientLog.Document.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ClientLog.Document.post>[0]
      options?: Parameters<typeof client.ClientLog.Document.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientLogDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ClientLog.Document.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClientLogDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.ClientLog.Document.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ClientLog.Document.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ClientLog.Document.post>[0]
            options?: Parameters<typeof client.ClientLog.Document.post>[1]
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
    const mutationDefaults = getPostClientLogDocumentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsMutationKey() {
  return ['Collections', '/Collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Collections.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Collections.post>[0]
      options?: Parameters<typeof client.Collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.Collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Collections.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Collections.post>[0]
            options?: Parameters<typeof client.Collections.post>[1]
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
    const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsCollectionIdItemsMutationKey() {
  return ['Collections', '/Collections/{collectionId}/Items', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[0]
      options: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Collections(params).Items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[0]
            options: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[1]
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
    const mutationDefaults = getPostCollectionsCollectionIdItemsMutationOptions<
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

export function getDeleteCollectionsCollectionIdItemsMutationKey() {
  return ['Collections', '/Collections/{collectionId}/Items', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[0]
      options: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Collections(params).Items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[0]
            options: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[1]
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
    const mutationDefaults = getDeleteCollectionsCollectionIdItemsMutationOptions<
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

export function getSystemConfigurationQueryKey() {
  return ['System', '/System/Configuration'] as const
}

export function getSystemConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConfigurationQueryKey>
  >({
    queryKey: getSystemConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Configuration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemConfigurationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSystemConfigurationMutationKey() {
  return ['System', '/System/Configuration', 'POST'] as const
}

export function getPostSystemConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.System.Configuration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.System.Configuration.post>[0]
      options?: Parameters<typeof client.System.Configuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.System.Configuration.post>[0]
            options?: Parameters<typeof client.System.Configuration.post>[1]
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
    const mutationDefaults = getPostSystemConfigurationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemConfigurationKeyQueryKey(
  params: Parameters<typeof client.System.Configuration>[0],
) {
  return ['System', '/System/Configuration/{key}', params] as const
}

export function getSystemConfigurationKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.System.Configuration>[0],
  options?: Parameters<ReturnType<typeof client.System.Configuration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConfigurationKeyQueryKey>
  >({
    queryKey: getSystemConfigurationKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Configuration(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConfigurationKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.System.Configuration>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConfigurationKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.System.Configuration>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemConfigurationKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSystemConfigurationKeyMutationKey() {
  return ['System', '/System/Configuration/{key}', 'POST'] as const
}

export function getPostSystemConfigurationKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.System.Configuration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
      options?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemConfigurationKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.Configuration(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemConfigurationKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.System.Configuration>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
            options?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[1]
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
    const mutationDefaults = getPostSystemConfigurationKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSystemConfigurationBrandingMutationKey() {
  return ['System', '/System/Configuration/Branding', 'POST'] as const
}

export function getPostSystemConfigurationBrandingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.Branding.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.System.Configuration.Branding.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.System.Configuration.Branding.post>[0]
      options?: Parameters<typeof client.System.Configuration.Branding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemConfigurationBrandingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.Configuration.Branding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemConfigurationBranding<
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.Branding.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.Branding.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.System.Configuration.Branding.post>[0]
            options?: Parameters<typeof client.System.Configuration.Branding.post>[1]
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
    const mutationDefaults = getPostSystemConfigurationBrandingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemConfigurationMetadataOptionsDefaultQueryKey() {
  return ['System', '/System/Configuration/MetadataOptions/Default'] as const
}

export function getSystemConfigurationMetadataOptionsDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.System.Configuration.MetadataOptions.Default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConfigurationMetadataOptionsDefaultQueryKey>
  >({
    queryKey: getSystemConfigurationMetadataOptionsDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Configuration.MetadataOptions.Default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConfigurationMetadataOptionsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConfigurationMetadataOptionsDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Configuration.MetadataOptions.Default.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemConfigurationMetadataOptionsDefaultQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWebConfigurationPageQueryKey(
  options?: Parameters<typeof client.web.ConfigurationPage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web', '/web/ConfigurationPage', keyArgs] as const
}

export function getWebConfigurationPageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>['error'], null>,
>(options?: Parameters<typeof client.web.ConfigurationPage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebConfigurationPageQueryKey>
  >({
    queryKey: getWebConfigurationPageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.web.ConfigurationPage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebConfigurationPage<
  TData = Extract<
    Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebConfigurationPageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.web.ConfigurationPage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebConfigurationPageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWebConfigurationPagesQueryKey(
  options?: Parameters<typeof client.web.ConfigurationPages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web', '/web/ConfigurationPages', keyArgs] as const
}

export function getWebConfigurationPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>['error'], null>,
>(options?: Parameters<typeof client.web.ConfigurationPages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebConfigurationPagesQueryKey>
  >({
    queryKey: getWebConfigurationPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.web.ConfigurationPages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebConfigurationPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebConfigurationPagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.web.ConfigurationPages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebConfigurationPagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDevicesQueryKey(options?: Parameters<typeof client.Devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices', keyArgs] as const
}

export function getDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.get>>['error'], null>,
>(options?: Parameters<typeof client.Devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesQueryKey>
  >({
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDevices<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDevicesMutationKey() {
  return ['Devices', '/Devices', 'DELETE'] as const
}

export function getDeleteDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Devices.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Devices.delete>[0]
      options?: Parameters<typeof client.Devices.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Devices.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Devices.delete>[0]
            options?: Parameters<typeof client.Devices.delete>[1]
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
    const mutationDefaults = getDeleteDevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDevicesInfoQueryKey(options: Parameters<typeof client.Devices.Info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices/Info', keyArgs] as const
}

export function getDevicesInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Info.get>>['error'], null>,
>(options: Parameters<typeof client.Devices.Info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesInfoQueryKey>
  >({
    queryKey: getDevicesInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Devices.Info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDevicesInfo<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Info.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDevicesInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Devices.Info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDevicesInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDevicesOptionsQueryKey(
  options: Parameters<typeof client.Devices.Options.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices/Options', keyArgs] as const
}

export function getDevicesOptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.get>>['error'], null>,
>(options: Parameters<typeof client.Devices.Options.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesOptionsQueryKey>
  >({
    queryKey: getDevicesOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Devices.Options.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDevicesOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDevicesOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Devices.Options.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDevicesOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDevicesOptionsMutationKey() {
  return ['Devices', '/Devices/Options', 'POST'] as const
}

export function getPostDevicesOptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Devices.Options.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Devices.Options.post>[0]
      options: Parameters<typeof client.Devices.Options.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Devices.Options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDevicesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.Options.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Devices.Options.post>[0]
            options: Parameters<typeof client.Devices.Options.post>[1]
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
    const mutationDefaults = getPostDevicesOptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDisplayPreferencesDisplayPreferencesIdQueryKey(
  params: Parameters<typeof client.DisplayPreferences>[0],
  options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'DisplayPreferences',
    '/DisplayPreferences/{displayPreferencesId}',
    params,
    keyArgs,
  ] as const
}

export function getDisplayPreferencesDisplayPreferencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.DisplayPreferences>[0],
  options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDisplayPreferencesDisplayPreferencesIdQueryKey>
  >({
    queryKey: getDisplayPreferencesDisplayPreferencesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .DisplayPreferences(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDisplayPreferencesDisplayPreferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.DisplayPreferences>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDisplayPreferencesDisplayPreferencesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDisplayPreferencesDisplayPreferencesIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostDisplayPreferencesDisplayPreferencesIdMutationKey() {
  return ['DisplayPreferences', '/DisplayPreferences/{displayPreferencesId}', 'POST'] as const
}

export function getPostDisplayPreferencesDisplayPreferencesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.DisplayPreferences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[0]
      options: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisplayPreferencesDisplayPreferencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DisplayPreferences(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisplayPreferencesDisplayPreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.DisplayPreferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[0]
            options: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[1]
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
    const mutationDefaults = getPostDisplayPreferencesDisplayPreferencesIdMutationOptions<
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

export function getEnvironmentDefaultDirectoryBrowserQueryKey() {
  return ['Environment', '/Environment/DefaultDirectoryBrowser'] as const
}

export function getEnvironmentDefaultDirectoryBrowserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Environment.DefaultDirectoryBrowser.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentDefaultDirectoryBrowserQueryKey>
  >({
    queryKey: getEnvironmentDefaultDirectoryBrowserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Environment.DefaultDirectoryBrowser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentDefaultDirectoryBrowser<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentDefaultDirectoryBrowserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Environment.DefaultDirectoryBrowser.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvironmentDefaultDirectoryBrowserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEnvironmentDirectoryContentsQueryKey(
  options: Parameters<typeof client.Environment.DirectoryContents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Environment', '/Environment/DirectoryContents', keyArgs] as const
}

export function getEnvironmentDirectoryContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.Environment.DirectoryContents.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentDirectoryContentsQueryKey>
  >({
    queryKey: getEnvironmentDirectoryContentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Environment.DirectoryContents.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentDirectoryContents<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentDirectoryContentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Environment.DirectoryContents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEnvironmentDirectoryContentsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEnvironmentDrivesQueryKey() {
  return ['Environment', '/Environment/Drives'] as const
}

export function getEnvironmentDrivesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.Drives.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.Drives.get>>['error'], null>,
>(options?: Parameters<typeof client.Environment.Drives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Environment.Drives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentDrivesQueryKey>
  >({
    queryKey: getEnvironmentDrivesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Environment.Drives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentDrives<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.Drives.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.Drives.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.Drives.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentDrivesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Environment.Drives.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentDrivesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEnvironmentParentPathQueryKey(
  options: Parameters<typeof client.Environment.ParentPath.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Environment', '/Environment/ParentPath', keyArgs] as const
}

export function getEnvironmentParentPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>['error'], null>,
>(options: Parameters<typeof client.Environment.ParentPath.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentParentPathQueryKey>
  >({
    queryKey: getEnvironmentParentPathQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Environment.ParentPath.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentParentPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentParentPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Environment.ParentPath.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEnvironmentParentPathQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEnvironmentValidatePathMutationKey() {
  return ['Environment', '/Environment/ValidatePath', 'POST'] as const
}

export function getPostEnvironmentValidatePathMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Environment.ValidatePath.post>[0]
      options?: Parameters<typeof client.Environment.ValidatePath.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentValidatePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Environment.ValidatePath.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEnvironmentValidatePath<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Environment.ValidatePath.post>[0]
            options?: Parameters<typeof client.Environment.ValidatePath.post>[1]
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
    const mutationDefaults = getPostEnvironmentValidatePathMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getItemsFiltersQueryKey(options?: Parameters<typeof client.Items.Filters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Filters', keyArgs] as const
}

export function getItemsFiltersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.Filters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsFiltersQueryKey>
  >({
    queryKey: getItemsFiltersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.Filters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsFilters<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Filters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsFiltersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getItemsFilters2QueryKey(
  options?: Parameters<typeof client.Items.Filters2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Filters2', keyArgs] as const
}

export function getItemsFilters2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters2.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.Filters2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsFilters2QueryKey>
  >({
    queryKey: getItemsFilters2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.Filters2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsFilters2<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsFilters2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Filters2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsFilters2QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGenresQueryKey(options?: Parameters<typeof client.Genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres', keyArgs] as const
}

export function getGenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Genres.get>>['error'], null>,
>(options?: Parameters<typeof client.Genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresQueryKey>
  >({
    queryKey: getGenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGenres<
  TData = Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Genres.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Genres.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGenresGenreNameQueryKey(
  params: Parameters<typeof client.Genres>[0],
  options?: Parameters<ReturnType<typeof client.Genres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{genreName}', params, keyArgs] as const
}

export function getGenresGenreNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Genres>[0],
  options?: Parameters<ReturnType<typeof client.Genres>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresGenreNameQueryKey>
  >({
    queryKey: getGenresGenreNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Genres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGenresGenreName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Genres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenresGenreNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Genres>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresGenreNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getArtistsNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Artists>[0],
  params2: Parameters<ReturnType<typeof client.Artists>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Artists',
    '/Artists/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getArtistsNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  params2: Parameters<ReturnType<typeof client.Artists>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArtistsNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getArtistsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Artists(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArtistsNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Artists>[0],
  params2: () => Parameters<ReturnType<typeof client.Artists>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArtistsNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArtistsNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadArtistsNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Artists>[0],
  params2: Parameters<ReturnType<typeof client.Artists>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Artists',
    '/Artists/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadArtistsNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  params2: Parameters<ReturnType<typeof client.Artists>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadArtistsNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadArtistsNameImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Artists(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadArtistsNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Artists>[0],
  params2: () => Parameters<ReturnType<typeof client.Artists>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadArtistsNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadArtistsNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBrandingSplashscreenQueryKey(
  options?: Parameters<typeof client.Branding.Splashscreen.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Branding', '/Branding/Splashscreen', keyArgs] as const
}

export function getBrandingSplashscreenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Branding.Splashscreen.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Splashscreen.get>>['error'], null>,
>(options?: Parameters<typeof client.Branding.Splashscreen.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Branding.Splashscreen.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingSplashscreenQueryKey>
  >({
    queryKey: getBrandingSplashscreenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Branding.Splashscreen.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBrandingSplashscreen<
  TData = Extract<
    Awaited<ReturnType<typeof client.Branding.Splashscreen.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Splashscreen.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Branding.Splashscreen.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBrandingSplashscreenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Branding.Splashscreen.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandingSplashscreenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBrandingSplashscreenMutationKey() {
  return ['Branding', '/Branding/Splashscreen', 'POST'] as const
}

export function getPostBrandingSplashscreenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Splashscreen.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Branding.Splashscreen.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Branding.Splashscreen.post>[0]
      options?: Parameters<typeof client.Branding.Splashscreen.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrandingSplashscreenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Branding.Splashscreen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBrandingSplashscreen<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Splashscreen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Branding.Splashscreen.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Branding.Splashscreen.post>[0]
            options?: Parameters<typeof client.Branding.Splashscreen.post>[1]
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
    const mutationDefaults = getPostBrandingSplashscreenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBrandingSplashscreenMutationKey() {
  return ['Branding', '/Branding/Splashscreen', 'DELETE'] as const
}

export function getDeleteBrandingSplashscreenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Splashscreen.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Branding.Splashscreen.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Branding.Splashscreen.delete>[0]
      options?: Parameters<typeof client.Branding.Splashscreen.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBrandingSplashscreenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Branding.Splashscreen.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBrandingSplashscreen<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Splashscreen.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Branding.Splashscreen.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Branding.Splashscreen.delete>[0]
            options?: Parameters<typeof client.Branding.Splashscreen.delete>[1]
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
    const mutationDefaults = getDeleteBrandingSplashscreenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGenresNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getGenresNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenresNameImagesImageTypeQueryKey>
  >({
    queryKey: getGenresNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Genres(params)
        .Images(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGenresNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Genres>[0],
  params2: () => Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenresNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenresNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadGenresNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getHeadGenresNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadGenresNameImagesImageTypeQueryKey>
  >({
    queryKey: getHeadGenresNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Genres(params)
        .Images(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadGenresNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Genres>[0],
  params2: () => Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadGenresNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadGenresNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGenresNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Genres',
    '/Genres/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getGenresNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenresNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Genres(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGenresNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Genres>[0],
  params2: () => Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenresNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenresNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadGenresNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Genres',
    '/Genres/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadGenresNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadGenresNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Genres(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadGenresNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Genres>[0],
  params2: () => Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadGenresNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadGenresNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdImagesQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/Images', params] as const
}

export function getItemsItemIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdImagesQueryKey>
  >({
    queryKey: getItemsItemIdImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Images']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsItemIdImagesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getItemsItemIdImagesImageTypeQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getItemsItemIdImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdImagesImageTypeQueryKey>
  >({
    queryKey: getItemsItemIdImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsItemIdImagesImageTypeMutationKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}', 'POST'] as const
}

export function getPostItemsItemIdImagesImageTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdImagesImageTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).Images(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[1]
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
    const mutationDefaults = getPostItemsItemIdImagesImageTypeMutationOptions<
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

export function getDeleteItemsItemIdImagesImageTypeMutationKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}', 'DELETE'] as const
}

export function getDeleteItemsItemIdImagesImageTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsItemIdImagesImageTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).Images(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[1]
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
    const mutationDefaults = getDeleteItemsItemIdImagesImageTypeMutationOptions<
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

export function getHeadItemsItemIdImagesImageTypeQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getHeadItemsItemIdImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadItemsItemIdImagesImageTypeQueryKey>
  >({
    queryKey: getHeadItemsItemIdImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadItemsItemIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadItemsItemIdImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadItemsItemIdImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getItemsItemIdImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getItemsItemIdImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsItemIdImagesImageTypeImageIndexMutationKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}/{imageIndex}', 'POST'] as const
}

export function getPostItemsItemIdImagesImageTypeImageIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdImagesImageTypeImageIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdImagesImageTypeImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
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
    const mutationDefaults = getPostItemsItemIdImagesImageTypeImageIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteItemsItemIdImagesImageTypeImageIndexMutationKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}/{imageIndex}', 'DELETE'] as const
}

export function getDeleteItemsItemIdImagesImageTypeImageIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsItemIdImagesImageTypeImageIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteItemsItemIdImagesImageTypeImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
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
    const mutationDefaults = getDeleteItemsItemIdImagesImageTypeImageIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHeadItemsItemIdImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadItemsItemIdImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadItemsItemIdImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadItemsItemIdImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadItemsItemIdImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadItemsItemIdImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadItemsItemIdImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >
  >[0],
  params8: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >
  >[0],
  params9: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}/{imageIndex}/{tag}/{format}/{maxWidth}/{maxHeight}/{percentPlayed}/{unplayedCount}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    params7,
    params8,
    params9,
    keyArgs,
  ] as const
}

export function getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >
  >[0],
  params8: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >
  >[0],
  params9: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                  >
                >
              >
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey
    >
  >({
    queryKey:
      getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        params7,
        params8,
        params9,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)(params4)(params5)(params6)(params7)(params8)(params9)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
  >[0],
  params6: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
  >[0],
  params7: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >
  >[0],
  params8: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >
  >[0],
  params9: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<
                        ReturnType<
                          ReturnType<
                            ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>
                          >
                        >
                      >
                    >
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
              >
            >
          >
        >
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryOptions<
        TData,
        TError
      >(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        params6(),
        params7(),
        params8(),
        params9(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >
  >[0],
  params8: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >
  >[0],
  params9: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}/{imageIndex}/{tag}/{format}/{maxWidth}/{maxHeight}/{percentPlayed}/{unplayedCount}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    params7,
    params8,
    params9,
    keyArgs,
  ] as const
}

export function getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >
  >[0],
  params8: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >
  >[0],
  params9: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                  >
                >
              >
            >
          >['head']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey
    >
  >({
    queryKey:
      getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        params7,
        params8,
        params9,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)(params4)(params5)(params6)(params7)(params8)(params9)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
                >
              >
            >
          >
        >['head']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
  >[0],
  params6: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
  >[0],
  params7: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >
  >[0],
  params8: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >
  >[0],
  params9: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<
                        ReturnType<
                          ReturnType<
                            ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>
                          >
                        >
                      >
                    >
                  >
                >['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
              >
            >
          >
        >
      >['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryOptions<
        TData,
        TError
      >(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        params6(),
        params7(),
        params8(),
        params9(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsItemIdImagesImageTypeImageIndexIndexMutationKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}/{imageIndex}/Index', 'POST'] as const
}

export function getPostItemsItemIdImagesImageTypeImageIndexIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdImagesImageTypeImageIndexIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Items(params)
        .Images(params2)(params3)
        .Index.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdImagesImageTypeImageIndexIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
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
    const mutationDefaults = getPostItemsItemIdImagesImageTypeImageIndexIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMusicGenresNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMusicGenresNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMusicGenresNameImagesImageTypeQueryKey>
  >({
    queryKey: getMusicGenresNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .Images(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenresNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MusicGenres>[0],
  params2: () => Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMusicGenresNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMusicGenresNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadMusicGenresNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getHeadMusicGenresNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadMusicGenresNameImagesImageTypeQueryKey>
  >({
    queryKey: getHeadMusicGenresNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .Images(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadMusicGenresNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MusicGenres>[0],
  params2: () => Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadMusicGenresNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadMusicGenresNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMusicGenresNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getMusicGenresNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMusicGenresNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getMusicGenresNameImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenresNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MusicGenres>[0],
  params2: () => Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMusicGenresNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMusicGenresNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadMusicGenresNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadMusicGenresNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MusicGenres>[0],
  params2: () => Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadMusicGenresNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPersonsNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getPersonsNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPersonsNameImagesImageTypeQueryKey>
  >({
    queryKey: getPersonsNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Persons(params)
        .Images(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPersonsNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Persons>[0],
  params2: () => Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPersonsNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPersonsNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadPersonsNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getHeadPersonsNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadPersonsNameImagesImageTypeQueryKey>
  >({
    queryKey: getHeadPersonsNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Persons(params)
        .Images(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadPersonsNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Persons>[0],
  params2: () => Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadPersonsNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadPersonsNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPersonsNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Persons',
    '/Persons/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getPersonsNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPersonsNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getPersonsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Persons(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPersonsNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Persons>[0],
  params2: () => Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPersonsNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPersonsNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadPersonsNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Persons',
    '/Persons/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadPersonsNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadPersonsNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadPersonsNameImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Persons(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadPersonsNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Persons>[0],
  params2: () => Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadPersonsNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadPersonsNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiosNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getStudiosNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiosNameImagesImageTypeQueryKey>
  >({
    queryKey: getStudiosNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Studios(params)
        .Images(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiosNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Studios>[0],
  params2: () => Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiosNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiosNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadStudiosNameImagesImageTypeQueryKey(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getHeadStudiosNameImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadStudiosNameImagesImageTypeQueryKey>
  >({
    queryKey: getHeadStudiosNameImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Studios(params)
        .Images(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadStudiosNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Studios>[0],
  params2: () => Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadStudiosNameImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadStudiosNameImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStudiosNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Studios',
    '/Studios/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getStudiosNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudiosNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getStudiosNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Studios(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiosNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Studios>[0],
  params2: () => Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiosNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudiosNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadStudiosNameImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Studios',
    '/Studios/{name}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadStudiosNameImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadStudiosNameImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadStudiosNameImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Studios(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadStudiosNameImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Studios>[0],
  params2: () => Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadStudiosNameImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadStudiosNameImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUserImageQueryKey(options?: Parameters<typeof client.UserImage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['UserImage', '/UserImage', keyArgs] as const
}

export function getUserImageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.UserImage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.get>>['error'], null>,
>(options?: Parameters<typeof client.UserImage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.UserImage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserImageQueryKey>
  >({
    queryKey: getUserImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.UserImage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserImage<
  TData = Extract<Awaited<ReturnType<typeof client.UserImage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.UserImage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserImage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserImageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserImageMutationKey() {
  return ['UserImage', '/UserImage', 'POST'] as const
}

export function getPostUserImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UserImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UserImage.post>[0]
      options?: Parameters<typeof client.UserImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserImage<
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UserImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UserImage.post>[0]
            options?: Parameters<typeof client.UserImage.post>[1]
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
    const mutationDefaults = getPostUserImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserImageMutationKey() {
  return ['UserImage', '/UserImage', 'DELETE'] as const
}

export function getDeleteUserImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UserImage.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.UserImage.delete>[0]
      options?: Parameters<typeof client.UserImage.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserImage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserImage<
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UserImage.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.UserImage.delete>[0]
            options?: Parameters<typeof client.UserImage.delete>[1]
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
    const mutationDefaults = getDeleteUserImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHeadUserImageQueryKey(options?: Parameters<typeof client.UserImage.head>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['UserImage', '/UserImage', keyArgs] as const
}

export function getHeadUserImageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.UserImage.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.head>>['error'], null>,
>(options?: Parameters<typeof client.UserImage.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.UserImage.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadUserImageQueryKey>
  >({
    queryKey: getHeadUserImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.UserImage.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHeadUserImage<
  TData = Extract<Awaited<ReturnType<typeof client.UserImage.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserImage.head>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.UserImage.head>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeadUserImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserImage.head>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadUserImageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlbumsItemIdInstantMixQueryKey(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{itemId}/InstantMix', params, keyArgs] as const
}

export function getAlbumsItemIdInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlbumsItemIdInstantMixQueryKey>
  >({
    queryKey: getAlbumsItemIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Albums(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlbumsItemIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Albums>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlbumsItemIdInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlbumsItemIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getArtistsItemIdInstantMixQueryKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{itemId}/InstantMix', params, keyArgs] as const
}

export function getArtistsItemIdInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArtistsItemIdInstantMixQueryKey>
  >({
    queryKey: getArtistsItemIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Artists(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArtistsItemIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Artists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArtistsItemIdInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArtistsItemIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdInstantMixQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/InstantMix', params, keyArgs] as const
}

export function getItemsItemIdInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdInstantMixQueryKey>
  >({
    queryKey: getItemsItemIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMusicGenresNameInstantMixQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{name}/InstantMix', params, keyArgs] as const
}

export function getMusicGenresNameInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMusicGenresNameInstantMixQueryKey>
  >({
    queryKey: getMusicGenresNameInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenresNameInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MusicGenres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMusicGenresNameInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMusicGenresNameInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMusicGenresInstantMixQueryKey(
  options: Parameters<typeof client.MusicGenres.InstantMix.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/InstantMix', keyArgs] as const
}

export function getMusicGenresInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.MusicGenres.InstantMix.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.InstantMix.get>>['error'], null>,
>(options: Parameters<typeof client.MusicGenres.InstantMix.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.MusicGenres.InstantMix.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMusicGenresInstantMixQueryKey>
  >({
    queryKey: getMusicGenresInstantMixQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.MusicGenres.InstantMix.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenresInstantMix<
  TData = Extract<
    Awaited<ReturnType<typeof client.MusicGenres.InstantMix.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.InstantMix.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.MusicGenres.InstantMix.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMusicGenresInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.MusicGenres.InstantMix.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMusicGenresInstantMixQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlaylistsItemIdInstantMixQueryKey(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{itemId}/InstantMix', params, keyArgs] as const
}

export function getPlaylistsItemIdInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsItemIdInstantMixQueryKey>
  >({
    queryKey: getPlaylistsItemIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Playlists(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsItemIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsItemIdInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsItemIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSongsItemIdInstantMixQueryKey(
  params: Parameters<typeof client.Songs>[0],
  options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Songs', '/Songs/{itemId}/InstantMix', params, keyArgs] as const
}

export function getSongsItemIdInstantMixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Songs>[0],
  options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSongsItemIdInstantMixQueryKey>
  >({
    queryKey: getSongsItemIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Songs(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSongsItemIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Songs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSongsItemIdInstantMixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSongsItemIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdExternalIdInfosQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/ExternalIdInfos', params] as const
}

export function getItemsItemIdExternalIdInfosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdExternalIdInfosQueryKey>
  >({
    queryKey: getItemsItemIdExternalIdInfosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .ExternalIdInfos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdExternalIdInfos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdExternalIdInfosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdExternalIdInfosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchApplyItemIdMutationKey() {
  return ['Items', '/Items/RemoteSearch/Apply/{itemId}', 'POST'] as const
}

export function getPostItemsRemoteSearchApplyItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items.RemoteSearch.Apply>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchApplyItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.Apply(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchApplyItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items.RemoteSearch.Apply>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchApplyItemIdMutationOptions<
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

export function getPostItemsRemoteSearchBookMutationKey() {
  return ['Items', '/Items/RemoteSearch/Book', 'POST'] as const
}

export function getPostItemsRemoteSearchBookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Book.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Book.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.Book.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchBook<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.Book.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Book.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchBookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchBoxSetMutationKey() {
  return ['Items', '/Items/RemoteSearch/BoxSet', 'POST'] as const
}

export function getPostItemsRemoteSearchBoxSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchBoxSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.BoxSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchBoxSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchBoxSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchMovieMutationKey() {
  return ['Items', '/Items/RemoteSearch/Movie', 'POST'] as const
}

export function getPostItemsRemoteSearchMovieMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Movie.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Movie.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchMovieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.Movie.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchMovie<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.Movie.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Movie.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchMovieMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchMusicAlbumMutationKey() {
  return ['Items', '/Items/RemoteSearch/MusicAlbum', 'POST'] as const
}

export function getPostItemsRemoteSearchMusicAlbumMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchMusicAlbumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.MusicAlbum.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchMusicAlbum<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchMusicAlbumMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchMusicArtistMutationKey() {
  return ['Items', '/Items/RemoteSearch/MusicArtist', 'POST'] as const
}

export function getPostItemsRemoteSearchMusicArtistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchMusicArtistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.MusicArtist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchMusicArtist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchMusicArtistMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchMusicVideoMutationKey() {
  return ['Items', '/Items/RemoteSearch/MusicVideo', 'POST'] as const
}

export function getPostItemsRemoteSearchMusicVideoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchMusicVideoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.MusicVideo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchMusicVideo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchMusicVideoMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchPersonMutationKey() {
  return ['Items', '/Items/RemoteSearch/Person', 'POST'] as const
}

export function getPostItemsRemoteSearchPersonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Person.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Person.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchPersonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.Person.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchPerson<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.Person.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Person.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchPersonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchSeriesMutationKey() {
  return ['Items', '/Items/RemoteSearch/Series', 'POST'] as const
}

export function getPostItemsRemoteSearchSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Series.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Series.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.Series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchSeries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.Series.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Series.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchSeriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsRemoteSearchTrailerMutationKey() {
  return ['Items', '/Items/RemoteSearch/Trailer', 'POST'] as const
}

export function getPostItemsRemoteSearchTrailerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsRemoteSearchTrailerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.RemoteSearch.Trailer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsRemoteSearchTrailer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[1]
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
    const mutationDefaults = getPostItemsRemoteSearchTrailerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsItemIdRefreshMutationKey() {
  return ['Items', '/Items/{itemId}/Refresh', 'POST'] as const
}

export function getPostItemsItemIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).Refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[1]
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
    const mutationDefaults = getPostItemsItemIdRefreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getItemsQueryKey(options?: Parameters<typeof client.Items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items', keyArgs] as const
}

export function getItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsQueryKey>
  >({
    queryKey: getItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItems<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteItemsMutationKey() {
  return ['Items', '/Items', 'DELETE'] as const
}

export function getDeleteItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Items.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Items.delete>[0]
      options?: Parameters<typeof client.Items.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Items.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Items.delete>[0]
            options?: Parameters<typeof client.Items.delete>[1]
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
    const mutationDefaults = getDeleteItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserItemsItemIdUserDataQueryKey(
  params: Parameters<typeof client.UserItems>[0],
  options?: Parameters<ReturnType<typeof client.UserItems>['UserData']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['UserItems', '/UserItems/{itemId}/UserData', params, keyArgs] as const
}

export function getUserItemsItemIdUserDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.UserItems>[0],
  options?: Parameters<ReturnType<typeof client.UserItems>['UserData']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserItemsItemIdUserDataQueryKey>
  >({
    queryKey: getUserItemsItemIdUserDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .UserItems(params)
        .UserData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserItemsItemIdUserData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.UserItems>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserItemsItemIdUserDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.UserItems>['UserData']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserItemsItemIdUserDataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUserItemsItemIdUserDataMutationKey() {
  return ['UserItems', '/UserItems/{itemId}/UserData', 'POST'] as const
}

export function getPostUserItemsItemIdUserDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.UserItems>['UserData']['post']>[0]
      options?: Parameters<ReturnType<typeof client.UserItems>['UserData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserItemsItemIdUserDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserItems(params).UserData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserItemsItemIdUserData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserItems>['UserData']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.UserItems>['UserData']['post']>[0]
            options?: Parameters<ReturnType<typeof client.UserItems>['UserData']['post']>[1]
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
    const mutationDefaults = getPostUserItemsItemIdUserDataMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserItemsResumeQueryKey(
  options?: Parameters<typeof client.UserItems.Resume.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['UserItems', '/UserItems/Resume', keyArgs] as const
}

export function getUserItemsResumeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.UserItems.Resume.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserItems.Resume.get>>['error'], null>,
>(options?: Parameters<typeof client.UserItems.Resume.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.UserItems.Resume.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserItemsResumeQueryKey>
  >({
    queryKey: getUserItemsResumeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.UserItems.Resume.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserItemsResume<
  TData = Extract<Awaited<ReturnType<typeof client.UserItems.Resume.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserItems.Resume.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.UserItems.Resume.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserItemsResumeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserItems.Resume.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserItemsResumeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getItemsItemIdQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}', params, keyArgs] as const
}

export function getItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdQueryKey>
  >({
    queryKey: getItemsItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsItemIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostItemsItemIdMutationKey() {
  return ['Items', '/Items/{itemId}', 'POST'] as const
}

export function getPostItemsItemIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Items>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Items>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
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
    const mutationDefaults = getPostItemsItemIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteItemsItemIdMutationKey() {
  return ['Items', '/Items/{itemId}', 'DELETE'] as const
}

export function getDeleteItemsItemIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteItemsItemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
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
    const mutationDefaults = getDeleteItemsItemIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostItemsItemIdContentTypeMutationKey() {
  return ['Items', '/Items/{itemId}/ContentType', 'POST'] as const
}

export function getPostItemsItemIdContentTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).ContentType.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdContentType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[1]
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
    const mutationDefaults = getPostItemsItemIdContentTypeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getItemsItemIdMetadataEditorQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/MetadataEditor', params] as const
}

export function getItemsItemIdMetadataEditorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['MetadataEditor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdMetadataEditorQueryKey>
  >({
    queryKey: getItemsItemIdMetadataEditorQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .MetadataEditor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdMetadataEditor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdMetadataEditorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['MetadataEditor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdMetadataEditorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlbumsItemIdSimilarQueryKey(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{itemId}/Similar', params, keyArgs] as const
}

export function getAlbumsItemIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlbumsItemIdSimilarQueryKey>
  >({
    queryKey: getAlbumsItemIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Albums(params)
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlbumsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Albums>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlbumsItemIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlbumsItemIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getArtistsItemIdSimilarQueryKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{itemId}/Similar', params, keyArgs] as const
}

export function getArtistsItemIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArtistsItemIdSimilarQueryKey>
  >({
    queryKey: getArtistsItemIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Artists(params)
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArtistsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Artists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArtistsItemIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArtistsItemIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdAncestorsQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Ancestors', params, keyArgs] as const
}

export function getItemsItemIdAncestorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdAncestorsQueryKey>
  >({
    queryKey: getItemsItemIdAncestorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Ancestors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdAncestors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdAncestorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdAncestorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdCollectionsQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Collections', params, keyArgs] as const
}

export function getItemsItemIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdCollectionsQueryKey>
  >({
    queryKey: getItemsItemIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Collections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Collections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdDownloadQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/Download', params] as const
}

export function getItemsItemIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdDownloadQueryKey>
  >({
    queryKey: getItemsItemIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdFileQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/File', params] as const
}

export function getItemsItemIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['File']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdFileQueryKey>
  >({
    queryKey: getItemsItemIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .File.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['File']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsItemIdFileQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getItemsItemIdSimilarQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Similar', params, keyArgs] as const
}

export function getItemsItemIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdSimilarQueryKey>
  >({
    queryKey: getItemsItemIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdThemeMediaQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeMedia', params, keyArgs] as const
}

export function getItemsItemIdThemeMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdThemeMediaQueryKey>
  >({
    queryKey: getItemsItemIdThemeMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .ThemeMedia.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdThemeMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdThemeMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdThemeMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdThemeSongsQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeSongs', params, keyArgs] as const
}

export function getItemsItemIdThemeSongsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdThemeSongsQueryKey>
  >({
    queryKey: getItemsItemIdThemeSongsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .ThemeSongs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdThemeSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdThemeSongsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdThemeSongsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdThemeVideosQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeVideos', params, keyArgs] as const
}

export function getItemsItemIdThemeVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdThemeVideosQueryKey>
  >({
    queryKey: getItemsItemIdThemeVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .ThemeVideos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdThemeVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdThemeVideosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdThemeVideosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsCountsQueryKey(options?: Parameters<typeof client.Items.Counts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Counts', keyArgs] as const
}

export function getItemsCountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Counts.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.Counts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsCountsQueryKey>
  >({
    queryKey: getItemsCountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.Counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsCounts<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Counts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsCountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Counts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsCountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLibrariesAvailableOptionsQueryKey(
  options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Libraries', '/Libraries/AvailableOptions', keyArgs] as const
}

export function getLibrariesAvailableOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLibrariesAvailableOptionsQueryKey>
  >({
    queryKey: getLibrariesAvailableOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Libraries.AvailableOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibrariesAvailableOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibrariesAvailableOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibrariesAvailableOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLibraryMediaUpdatedMutationKey() {
  return ['Library', '/Library/Media/Updated', 'POST'] as const
}

export function getPostLibraryMediaUpdatedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Media.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Library.Media.Updated.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Library.Media.Updated.post>[0]
      options?: Parameters<typeof client.Library.Media.Updated.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryMediaUpdatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.Media.Updated.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryMediaUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Media.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.Media.Updated.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Library.Media.Updated.post>[0]
            options?: Parameters<typeof client.Library.Media.Updated.post>[1]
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
    const mutationDefaults = getPostLibraryMediaUpdatedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLibraryMediaFoldersQueryKey(
  options?: Parameters<typeof client.Library.MediaFolders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Library', '/Library/MediaFolders', keyArgs] as const
}

export function getLibraryMediaFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.MediaFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>['error'], null>,
>(options?: Parameters<typeof client.Library.MediaFolders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLibraryMediaFoldersQueryKey>
  >({
    queryKey: getLibraryMediaFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Library.MediaFolders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibraryMediaFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.MediaFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.MediaFolders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibraryMediaFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.MediaFolders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibraryMediaFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLibraryMoviesAddedMutationKey() {
  return ['Library', '/Library/Movies/Added', 'POST'] as const
}

export function getPostLibraryMoviesAddedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Added.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Library.Movies.Added.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.Movies.Added.post>[0]
      options?: Parameters<typeof client.Library.Movies.Added.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryMoviesAddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.Movies.Added.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryMoviesAdded<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Added.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.Movies.Added.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.Movies.Added.post>[0]
            options?: Parameters<typeof client.Library.Movies.Added.post>[1]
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
    const mutationDefaults = getPostLibraryMoviesAddedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibraryMoviesUpdatedMutationKey() {
  return ['Library', '/Library/Movies/Updated', 'POST'] as const
}

export function getPostLibraryMoviesUpdatedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.Movies.Updated.post>[0]
      options?: Parameters<typeof client.Library.Movies.Updated.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryMoviesUpdatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.Movies.Updated.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryMoviesUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.Movies.Updated.post>[0]
            options?: Parameters<typeof client.Library.Movies.Updated.post>[1]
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
    const mutationDefaults = getPostLibraryMoviesUpdatedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLibraryPhysicalPathsQueryKey() {
  return ['Library', '/Library/PhysicalPaths'] as const
}

export function getLibraryPhysicalPathsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>['error'], null>,
>(options?: Parameters<typeof client.Library.PhysicalPaths.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLibraryPhysicalPathsQueryKey>
  >({
    queryKey: getLibraryPhysicalPathsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Library.PhysicalPaths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibraryPhysicalPaths<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibraryPhysicalPathsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.PhysicalPaths.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibraryPhysicalPathsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLibraryRefreshMutationKey() {
  return ['Library', '/Library/Refresh', 'POST'] as const
}

export function getPostLibraryRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Library.Refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.Refresh.post>[0]
      options?: Parameters<typeof client.Library.Refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.Refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Library.Refresh.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.Refresh.post>[0]
            options?: Parameters<typeof client.Library.Refresh.post>[1]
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
    const mutationDefaults = getPostLibraryRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibrarySeriesAddedMutationKey() {
  return ['Library', '/Library/Series/Added', 'POST'] as const
}

export function getPostLibrarySeriesAddedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Added.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Library.Series.Added.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.Series.Added.post>[0]
      options?: Parameters<typeof client.Library.Series.Added.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibrarySeriesAddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.Series.Added.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibrarySeriesAdded<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Added.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.Series.Added.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.Series.Added.post>[0]
            options?: Parameters<typeof client.Library.Series.Added.post>[1]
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
    const mutationDefaults = getPostLibrarySeriesAddedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibrarySeriesUpdatedMutationKey() {
  return ['Library', '/Library/Series/Updated', 'POST'] as const
}

export function getPostLibrarySeriesUpdatedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.Series.Updated.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.Series.Updated.post>[0]
      options?: Parameters<typeof client.Library.Series.Updated.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibrarySeriesUpdatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.Series.Updated.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibrarySeriesUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.Series.Updated.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.Series.Updated.post>[0]
            options?: Parameters<typeof client.Library.Series.Updated.post>[1]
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
    const mutationDefaults = getPostLibrarySeriesUpdatedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMoviesItemIdSimilarQueryKey(
  params: Parameters<typeof client.Movies>[0],
  options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Movies', '/Movies/{itemId}/Similar', params, keyArgs] as const
}

export function getMoviesItemIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Movies>[0],
  options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesItemIdSimilarQueryKey>
  >({
    queryKey: getMoviesItemIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Movies(params)
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMoviesItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesItemIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesItemIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getShowsItemIdSimilarQueryKey(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{itemId}/Similar', params, keyArgs] as const
}

export function getShowsItemIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsItemIdSimilarQueryKey>
  >({
    queryKey: getShowsItemIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Shows(params)
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShowsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsItemIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsItemIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTrailersItemIdSimilarQueryKey(
  params: Parameters<typeof client.Trailers>[0],
  options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Trailers', '/Trailers/{itemId}/Similar', params, keyArgs] as const
}

export function getTrailersItemIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trailers>[0],
  options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrailersItemIdSimilarQueryKey>
  >({
    queryKey: getTrailersItemIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Trailers(params)
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTrailersItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Trailers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrailersItemIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTrailersItemIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLibraryVirtualFoldersQueryKey() {
  return ['Library', '/Library/VirtualFolders'] as const
}

export function getLibraryVirtualFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>['error'], null>,
>(options?: Parameters<typeof client.Library.VirtualFolders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLibraryVirtualFoldersQueryKey>
  >({
    queryKey: getLibraryVirtualFoldersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Library.VirtualFolders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibraryVirtualFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibraryVirtualFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.VirtualFolders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibraryVirtualFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLibraryVirtualFoldersMutationKey() {
  return ['Library', '/Library/VirtualFolders', 'POST'] as const
}

export function getPostLibraryVirtualFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Library.VirtualFolders.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryVirtualFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Library.VirtualFolders.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.post>[1]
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
    const mutationDefaults = getPostLibraryVirtualFoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLibraryVirtualFoldersMutationKey() {
  return ['Library', '/Library/VirtualFolders', 'DELETE'] as const
}

export function getDeleteLibraryVirtualFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.VirtualFolders.delete>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLibraryVirtualFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.VirtualFolders.delete>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.delete>[1]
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
    const mutationDefaults = getDeleteLibraryVirtualFoldersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibraryVirtualFoldersLibraryOptionsMutationKey() {
  return ['Library', '/Library/VirtualFolders/LibraryOptions', 'POST'] as const
}

export function getPostLibraryVirtualFoldersLibraryOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryVirtualFoldersLibraryOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.LibraryOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryVirtualFoldersLibraryOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[1]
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
    const mutationDefaults = getPostLibraryVirtualFoldersLibraryOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibraryVirtualFoldersNameMutationKey() {
  return ['Library', '/Library/VirtualFolders/Name', 'POST'] as const
}

export function getPostLibraryVirtualFoldersNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.VirtualFolders.Name.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Name.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryVirtualFoldersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.Name.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryVirtualFoldersName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.VirtualFolders.Name.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Name.post>[1]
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
    const mutationDefaults = getPostLibraryVirtualFoldersNameMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibraryVirtualFoldersPathsMutationKey() {
  return ['Library', '/Library/VirtualFolders/Paths', 'POST'] as const
}

export function getPostLibraryVirtualFoldersPathsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Library.VirtualFolders.Paths.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Paths.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryVirtualFoldersPathsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.Paths.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryVirtualFoldersPaths<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Library.VirtualFolders.Paths.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Paths.post>[1]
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
    const mutationDefaults = getPostLibraryVirtualFoldersPathsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLibraryVirtualFoldersPathsMutationKey() {
  return ['Library', '/Library/VirtualFolders/Paths', 'DELETE'] as const
}

export function getDeleteLibraryVirtualFoldersPathsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLibraryVirtualFoldersPathsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.Paths.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLibraryVirtualFoldersPaths<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[1]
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
    const mutationDefaults = getDeleteLibraryVirtualFoldersPathsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibraryVirtualFoldersPathsUpdateMutationKey() {
  return ['Library', '/Library/VirtualFolders/Paths/Update', 'POST'] as const
}

export function getPostLibraryVirtualFoldersPathsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibraryVirtualFoldersPathsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Library.VirtualFolders.Paths.Update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraryVirtualFoldersPathsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[1]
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
    const mutationDefaults = getPostLibraryVirtualFoldersPathsUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvChannelMappingOptionsQueryKey(
  options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/ChannelMappingOptions', keyArgs] as const
}

export function getLiveTvChannelMappingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvChannelMappingOptionsQueryKey>
  >({
    queryKey: getLiveTvChannelMappingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.ChannelMappingOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvChannelMappingOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvChannelMappingOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvChannelMappingOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvChannelMappingsMutationKey() {
  return ['LiveTv', '/LiveTv/ChannelMappings', 'POST'] as const
}

export function getPostLiveTvChannelMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.LiveTv.ChannelMappings.post>[0]
      options?: Parameters<typeof client.LiveTv.ChannelMappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvChannelMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.ChannelMappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvChannelMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.ChannelMappings.post>[0]
            options?: Parameters<typeof client.LiveTv.ChannelMappings.post>[1]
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
    const mutationDefaults = getPostLiveTvChannelMappingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvChannelsQueryKey(
  options?: Parameters<typeof client.LiveTv.Channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Channels', keyArgs] as const
}

export function getLiveTvChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvChannelsQueryKey>
  >({
    queryKey: getLiveTvChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvChannels<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvChannelsChannelIdQueryKey(
  params: Parameters<typeof client.LiveTv.Channels>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Channels/{channelId}', params, keyArgs] as const
}

export function getLiveTvChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Channels>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvChannelsChannelIdQueryKey>
  >({
    queryKey: getLiveTvChannelsChannelIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Channels(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.Channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvChannelsChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvChannelsChannelIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvGuideInfoQueryKey() {
  return ['LiveTv', '/LiveTv/GuideInfo'] as const
}

export function getLiveTvGuideInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.GuideInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvGuideInfoQueryKey>
  >({
    queryKey: getLiveTvGuideInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.GuideInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvGuideInfo<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvGuideInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.GuideInfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvGuideInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvInfoQueryKey() {
  return ['LiveTv', '/LiveTv/Info'] as const
}

export function getLiveTvInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Info.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvInfoQueryKey>
  >({
    queryKey: getLiveTvInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvInfo<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvListingProvidersMutationKey() {
  return ['LiveTv', '/LiveTv/ListingProviders', 'POST'] as const
}

export function getPostLiveTvListingProvidersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.LiveTv.ListingProviders.post>[0]
      options?: Parameters<typeof client.LiveTv.ListingProviders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvListingProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.ListingProviders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvListingProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.ListingProviders.post>[0]
            options?: Parameters<typeof client.LiveTv.ListingProviders.post>[1]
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
    const mutationDefaults = getPostLiveTvListingProvidersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLiveTvListingProvidersMutationKey() {
  return ['LiveTv', '/LiveTv/ListingProviders', 'DELETE'] as const
}

export function getDeleteLiveTvListingProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.LiveTv.ListingProviders.delete>[0]
      options?: Parameters<typeof client.LiveTv.ListingProviders.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveTvListingProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.ListingProviders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLiveTvListingProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.LiveTv.ListingProviders.delete>[0]
            options?: Parameters<typeof client.LiveTv.ListingProviders.delete>[1]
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
    const mutationDefaults = getDeleteLiveTvListingProvidersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvListingProvidersDefaultQueryKey() {
  return ['LiveTv', '/LiveTv/ListingProviders/Default'] as const
}

export function getLiveTvListingProvidersDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.LiveTv.ListingProviders.Default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvListingProvidersDefaultQueryKey>
  >({
    queryKey: getLiveTvListingProvidersDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.ListingProviders.Default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvListingProvidersDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvListingProvidersDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ListingProviders.Default.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvListingProvidersDefaultQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvListingProvidersLineupsQueryKey(
  options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/ListingProviders/Lineups', keyArgs] as const
}

export function getLiveTvListingProvidersLineupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvListingProvidersLineupsQueryKey>
  >({
    queryKey: getLiveTvListingProvidersLineupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.ListingProviders.Lineups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvListingProvidersLineups<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvListingProvidersLineupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvListingProvidersLineupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvListingProvidersSchedulesDirectCountriesQueryKey() {
  return ['LiveTv', '/LiveTv/ListingProviders/SchedulesDirect/Countries'] as const
}

export function getLiveTvListingProvidersSchedulesDirectCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvListingProvidersSchedulesDirectCountriesQueryKey>
  >({
    queryKey: getLiveTvListingProvidersSchedulesDirectCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.ListingProviders.SchedulesDirect.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvListingProvidersSchedulesDirectCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvListingProvidersSchedulesDirectCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvListingProvidersSchedulesDirectCountriesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvLiveRecordingsRecordingIdStreamQueryKey(
  params: Parameters<typeof client.LiveTv.LiveRecordings>[0],
) {
  return ['LiveTv', '/LiveTv/LiveRecordings/{recordingId}/stream', params] as const
}

export function getLiveTvLiveRecordingsRecordingIdStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.LiveRecordings>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvLiveRecordingsRecordingIdStreamQueryKey>
  >({
    queryKey: getLiveTvLiveRecordingsRecordingIdStreamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.LiveRecordings(params).stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvLiveRecordingsRecordingIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.LiveRecordings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvLiveRecordingsRecordingIdStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvLiveRecordingsRecordingIdStreamQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvProgramsQueryKey(
  options?: Parameters<typeof client.LiveTv.Programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs', keyArgs] as const
}

export function getLiveTvProgramsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Programs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvProgramsQueryKey>
  >({
    queryKey: getLiveTvProgramsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvPrograms<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvProgramsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Programs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvProgramsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvProgramsMutationKey() {
  return ['LiveTv', '/LiveTv/Programs', 'POST'] as const
}

export function getPostLiveTvProgramsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LiveTv.Programs.post>[0]
      options?: Parameters<typeof client.LiveTv.Programs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvProgramsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.Programs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.Programs.post>[0]
            options?: Parameters<typeof client.LiveTv.Programs.post>[1]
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
    const mutationDefaults = getPostLiveTvProgramsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvProgramsProgramIdQueryKey(
  params: Parameters<typeof client.LiveTv.Programs>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs/{programId}', params, keyArgs] as const
}

export function getLiveTvProgramsProgramIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Programs>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvProgramsProgramIdQueryKey>
  >({
    queryKey: getLiveTvProgramsProgramIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Programs(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvProgramsProgramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.Programs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvProgramsProgramIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvProgramsProgramIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvProgramsRecommendedQueryKey(
  options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs/Recommended', keyArgs] as const
}

export function getLiveTvProgramsRecommendedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvProgramsRecommendedQueryKey>
  >({
    queryKey: getLiveTvProgramsRecommendedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Programs.Recommended.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvProgramsRecommended<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvProgramsRecommendedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvProgramsRecommendedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvRecordingsQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings', keyArgs] as const
}

export function getLiveTvRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Recordings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvRecordingsQueryKey>
  >({
    queryKey: getLiveTvRecordingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvRecordings<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvRecordingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvRecordingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvRecordingsRecordingIdQueryKey(
  params: Parameters<typeof client.LiveTv.Recordings>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/{recordingId}', params, keyArgs] as const
}

export function getLiveTvRecordingsRecordingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvRecordingsRecordingIdQueryKey>
  >({
    queryKey: getLiveTvRecordingsRecordingIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Recordings(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvRecordingsRecordingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.Recordings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvRecordingsRecordingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvRecordingsRecordingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteLiveTvRecordingsRecordingIdMutationKey() {
  return ['LiveTv', '/LiveTv/Recordings/{recordingId}', 'DELETE'] as const
}

export function getDeleteLiveTvRecordingsRecordingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LiveTv.Recordings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveTvRecordingsRecordingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.Recordings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLiveTvRecordingsRecordingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LiveTv.Recordings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[1]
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
    const mutationDefaults = getDeleteLiveTvRecordingsRecordingIdMutationOptions<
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

export function getLiveTvRecordingsFoldersQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Folders', keyArgs] as const
}

export function getLiveTvRecordingsFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvRecordingsFoldersQueryKey>
  >({
    queryKey: getLiveTvRecordingsFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Recordings.Folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvRecordingsFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvRecordingsFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvRecordingsFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvSeriesTimersQueryKey(
  options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/SeriesTimers', keyArgs] as const
}

export function getLiveTvSeriesTimersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvSeriesTimersQueryKey>
  >({
    queryKey: getLiveTvSeriesTimersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.SeriesTimers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvSeriesTimers<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvSeriesTimersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvSeriesTimersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvSeriesTimersMutationKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers', 'POST'] as const
}

export function getPostLiveTvSeriesTimersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LiveTv.SeriesTimers.post>[0]
      options?: Parameters<typeof client.LiveTv.SeriesTimers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvSeriesTimersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.SeriesTimers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvSeriesTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.SeriesTimers.post>[0]
            options?: Parameters<typeof client.LiveTv.SeriesTimers.post>[1]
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
    const mutationDefaults = getPostLiveTvSeriesTimersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvSeriesTimersTimerIdQueryKey(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
) {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', params] as const
}

export function getLiveTvSeriesTimersTimerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvSeriesTimersTimerIdQueryKey>
  >({
    queryKey: getLiveTvSeriesTimersTimerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.SeriesTimers(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvSeriesTimersTimerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvSeriesTimersTimerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvSeriesTimersTimerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostLiveTvSeriesTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', 'POST'] as const
}

export function getPostLiveTvSeriesTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LiveTv.SeriesTimers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvSeriesTimersTimerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.SeriesTimers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[1]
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
    const mutationDefaults = getPostLiveTvSeriesTimersTimerIdMutationOptions<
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

export function getDeleteLiveTvSeriesTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', 'DELETE'] as const
}

export function getDeleteLiveTvSeriesTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LiveTv.SeriesTimers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveTvSeriesTimersTimerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.SeriesTimers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[1]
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
    const mutationDefaults = getDeleteLiveTvSeriesTimersTimerIdMutationOptions<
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

export function getLiveTvTimersQueryKey(options?: Parameters<typeof client.LiveTv.Timers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Timers', keyArgs] as const
}

export function getLiveTvTimersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Timers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvTimersQueryKey>
  >({
    queryKey: getLiveTvTimersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Timers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvTimers<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvTimersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Timers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvTimersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvTimersMutationKey() {
  return ['LiveTv', '/LiveTv/Timers', 'POST'] as const
}

export function getPostLiveTvTimersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LiveTv.Timers.post>[0]
      options?: Parameters<typeof client.LiveTv.Timers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvTimersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.Timers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.Timers.post>[0]
            options?: Parameters<typeof client.LiveTv.Timers.post>[1]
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
    const mutationDefaults = getPostLiveTvTimersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvTimersTimerIdQueryKey(params: Parameters<typeof client.LiveTv.Timers>[0]) {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', params] as const
}

export function getLiveTvTimersTimerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Timers>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvTimersTimerIdQueryKey>
  >({
    queryKey: getLiveTvTimersTimerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Timers(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvTimersTimerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.Timers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvTimersTimerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvTimersTimerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostLiveTvTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', 'POST'] as const
}

export function getPostLiveTvTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LiveTv.Timers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvTimersTimerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.Timers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LiveTv.Timers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[1]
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
    const mutationDefaults = getPostLiveTvTimersTimerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLiveTvTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', 'DELETE'] as const
}

export function getDeleteLiveTvTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LiveTv.Timers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveTvTimersTimerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.Timers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LiveTv.Timers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[1]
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
    const mutationDefaults = getDeleteLiveTvTimersTimerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvTimersDefaultsQueryKey(
  options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Timers/Defaults', keyArgs] as const
}

export function getLiveTvTimersDefaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvTimersDefaultsQueryKey>
  >({
    queryKey: getLiveTvTimersDefaultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Timers.Defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvTimersDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvTimersDefaultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvTimersDefaultsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvTunerHostsMutationKey() {
  return ['LiveTv', '/LiveTv/TunerHosts', 'POST'] as const
}

export function getPostLiveTvTunerHostsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LiveTv.TunerHosts.post>[0]
      options?: Parameters<typeof client.LiveTv.TunerHosts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvTunerHostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.TunerHosts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvTunerHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.TunerHosts.post>[0]
            options?: Parameters<typeof client.LiveTv.TunerHosts.post>[1]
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
    const mutationDefaults = getPostLiveTvTunerHostsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLiveTvTunerHostsMutationKey() {
  return ['LiveTv', '/LiveTv/TunerHosts', 'DELETE'] as const
}

export function getDeleteLiveTvTunerHostsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.LiveTv.TunerHosts.delete>[0]
      options?: Parameters<typeof client.LiveTv.TunerHosts.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveTvTunerHostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.TunerHosts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLiveTvTunerHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.LiveTv.TunerHosts.delete>[0]
            options?: Parameters<typeof client.LiveTv.TunerHosts.delete>[1]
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
    const mutationDefaults = getDeleteLiveTvTunerHostsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLiveTvTunerHostsTypesQueryKey() {
  return ['LiveTv', '/LiveTv/TunerHosts/Types'] as const
}

export function getLiveTvTunerHostsTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.TunerHosts.Types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvTunerHostsTypesQueryKey>
  >({
    queryKey: getLiveTvTunerHostsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.TunerHosts.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvTunerHostsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvTunerHostsTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.TunerHosts.Types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvTunerHostsTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLiveTvTunersTunerIdResetMutationKey() {
  return ['LiveTv', '/LiveTv/Tuners/{tunerId}/Reset', 'POST'] as const
}

export function getPostLiveTvTunersTunerIdResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LiveTv.Tuners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveTvTunersTunerIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveTv.Tuners(params).Reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveTvTunersTunerIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.LiveTv.Tuners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[1]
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
    const mutationDefaults = getPostLiveTvTunersTunerIdResetMutationOptions<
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

export function getLiveTvTunersDiscoverQueryKey(
  options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Tuners/Discover', keyArgs] as const
}

export function getLiveTvTunersDiscoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvTunersDiscoverQueryKey>
  >({
    queryKey: getLiveTvTunersDiscoverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Tuners.Discover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvTunersDiscover<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvTunersDiscoverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvTunersDiscoverQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvTunersDiscvoverQueryKey(
  options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Tuners/Discvover', keyArgs] as const
}

export function getLiveTvTunersDiscvoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvTunersDiscvoverQueryKey>
  >({
    queryKey: getLiveTvTunersDiscvoverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Tuners.Discvover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvTunersDiscvover<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvTunersDiscvoverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvTunersDiscvoverQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocalizationCountriesQueryKey() {
  return ['Localization', '/Localization/Countries'] as const
}

export function getLocalizationCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Countries.get>>['error'], null>,
>(options?: Parameters<typeof client.Localization.Countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Localization.Countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocalizationCountriesQueryKey>
  >({
    queryKey: getLocalizationCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Localization.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocalizationCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Countries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.Countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocalizationCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.Countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocalizationCountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocalizationCulturesQueryKey() {
  return ['Localization', '/Localization/Cultures'] as const
}

export function getLocalizationCulturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Cultures.get>>['error'], null>,
>(options?: Parameters<typeof client.Localization.Cultures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Localization.Cultures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocalizationCulturesQueryKey>
  >({
    queryKey: getLocalizationCulturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Localization.Cultures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocalizationCultures<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Cultures.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocalizationCulturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.Cultures.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocalizationCulturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocalizationOptionsQueryKey() {
  return ['Localization', '/Localization/Options'] as const
}

export function getLocalizationOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Options.get>>['error'], null>,
>(options?: Parameters<typeof client.Localization.Options.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Localization.Options.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocalizationOptionsQueryKey>
  >({
    queryKey: getLocalizationOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Localization.Options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocalizationOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Options.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.Options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocalizationOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.Options.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocalizationOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocalizationParentalRatingsQueryKey() {
  return ['Localization', '/Localization/ParentalRatings'] as const
}

export function getLocalizationParentalRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Localization.ParentalRatings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocalizationParentalRatingsQueryKey>
  >({
    queryKey: getLocalizationParentalRatingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Localization.ParentalRatings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocalizationParentalRatings<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocalizationParentalRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.ParentalRatings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocalizationParentalRatingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAudioItemIdLyricsQueryKey(params: Parameters<typeof client.Audio>[0]) {
  return ['Audio', '/Audio/{itemId}/Lyrics', params] as const
}

export function getAudioItemIdLyricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['Lyrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdLyricsQueryKey>
  >({
    queryKey: getAudioItemIdLyricsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .Lyrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdLyrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdLyricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['Lyrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudioItemIdLyricsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAudioItemIdLyricsMutationKey() {
  return ['Audio', '/Audio/{itemId}/Lyrics', 'POST'] as const
}

export function getPostAudioItemIdLyricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Audio>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Audio>['Lyrics']['post']>[0]
      options: Parameters<ReturnType<typeof client.Audio>['Lyrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudioItemIdLyricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Audio(params).Lyrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAudioItemIdLyrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Audio>['Lyrics']['post']>[0]
            options: Parameters<ReturnType<typeof client.Audio>['Lyrics']['post']>[1]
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
    const mutationDefaults = getPostAudioItemIdLyricsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAudioItemIdLyricsMutationKey() {
  return ['Audio', '/Audio/{itemId}/Lyrics', 'DELETE'] as const
}

export function getDeleteAudioItemIdLyricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Audio>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Audio>['Lyrics']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Audio>['Lyrics']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAudioItemIdLyricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Audio(params).Lyrics.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAudioItemIdLyrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['Lyrics']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Audio>['Lyrics']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Audio>['Lyrics']['delete']>[1]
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
    const mutationDefaults = getDeleteAudioItemIdLyricsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAudioItemIdRemoteSearchLyricsQueryKey(
  params: Parameters<typeof client.Audio>[0],
) {
  return ['Audio', '/Audio/{itemId}/RemoteSearch/Lyrics', params] as const
}

export function getAudioItemIdRemoteSearchLyricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdRemoteSearchLyricsQueryKey>
  >({
    queryKey: getAudioItemIdRemoteSearchLyricsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .RemoteSearch.Lyrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdRemoteSearchLyrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdRemoteSearchLyricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAudioItemIdRemoteSearchLyricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAudioItemIdRemoteSearchLyricsLyricIdMutationKey() {
  return ['Audio', '/Audio/{itemId}/RemoteSearch/Lyrics/{lyricId}', 'POST'] as const
}

export function getPostAudioItemIdRemoteSearchLyricsLyricIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudioItemIdRemoteSearchLyricsLyricIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Audio(params)
        .RemoteSearch.Lyrics(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAudioItemIdRemoteSearchLyricsLyricId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Audio>[0],
  params2: () => Parameters<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Audio>['RemoteSearch']['Lyrics']>['post']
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
    const mutationDefaults = getPostAudioItemIdRemoteSearchLyricsLyricIdMutationOptions<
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

export function getProvidersLyricsLyricIdQueryKey(
  params: Parameters<typeof client.Providers.Lyrics>[0],
) {
  return ['Providers', '/Providers/Lyrics/{lyricId}', params] as const
}

export function getProvidersLyricsLyricIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Lyrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Lyrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Providers.Lyrics>[0],
  options?: Parameters<ReturnType<typeof client.Providers.Lyrics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Providers.Lyrics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersLyricsLyricIdQueryKey>
  >({
    queryKey: getProvidersLyricsLyricIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Providers.Lyrics(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProvidersLyricsLyricId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Lyrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Lyrics>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Providers.Lyrics>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Providers.Lyrics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProvidersLyricsLyricIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Providers.Lyrics>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProvidersLyricsLyricIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdPlaybackInfoQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/PlaybackInfo', params, keyArgs] as const
}

export function getItemsItemIdPlaybackInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdPlaybackInfoQueryKey>
  >({
    queryKey: getItemsItemIdPlaybackInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .PlaybackInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdPlaybackInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdPlaybackInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdPlaybackInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsItemIdPlaybackInfoMutationKey() {
  return ['Items', '/Items/{itemId}/PlaybackInfo', 'POST'] as const
}

export function getPostItemsItemIdPlaybackInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdPlaybackInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).PlaybackInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdPlaybackInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[1]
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
    const mutationDefaults = getPostItemsItemIdPlaybackInfoMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLiveStreamsCloseMutationKey() {
  return ['LiveStreams', '/LiveStreams/Close', 'POST'] as const
}

export function getPostLiveStreamsCloseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.LiveStreams.Close.post>[0]
      options: Parameters<typeof client.LiveStreams.Close.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveStreamsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveStreams.Close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveStreamsClose<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveStreams.Close.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.LiveStreams.Close.post>[0]
            options: Parameters<typeof client.LiveStreams.Close.post>[1]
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
    const mutationDefaults = getPostLiveStreamsCloseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLiveStreamsOpenMutationKey() {
  return ['LiveStreams', '/LiveStreams/Open', 'POST'] as const
}

export function getPostLiveStreamsOpenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LiveStreams.Open.post>[0]
      options?: Parameters<typeof client.LiveStreams.Open.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveStreamsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LiveStreams.Open.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLiveStreamsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveStreams.Open.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.LiveStreams.Open.post>[0]
            options?: Parameters<typeof client.LiveStreams.Open.post>[1]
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
    const mutationDefaults = getPostLiveStreamsOpenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPlaybackBitrateTestQueryKey(
  options?: Parameters<typeof client.Playback.BitrateTest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playback', '/Playback/BitrateTest', keyArgs] as const
}

export function getPlaybackBitrateTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>['error'], null>,
>(options?: Parameters<typeof client.Playback.BitrateTest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaybackBitrateTestQueryKey>
  >({
    queryKey: getPlaybackBitrateTestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Playback.BitrateTest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaybackBitrateTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaybackBitrateTestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Playback.BitrateTest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaybackBitrateTestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMediaSegmentsItemIdQueryKey(
  params: Parameters<typeof client.MediaSegments>[0],
  options?: Parameters<ReturnType<typeof client.MediaSegments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MediaSegments', '/MediaSegments/{itemId}', params, keyArgs] as const
}

export function getMediaSegmentsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MediaSegments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MediaSegments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MediaSegments>[0],
  options?: Parameters<ReturnType<typeof client.MediaSegments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.MediaSegments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaSegmentsItemIdQueryKey>
  >({
    queryKey: getMediaSegmentsItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MediaSegments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMediaSegmentsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MediaSegments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MediaSegments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MediaSegments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MediaSegments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMediaSegmentsItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.MediaSegments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMediaSegmentsItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMoviesRecommendationsQueryKey(
  options?: Parameters<typeof client.Movies.Recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Movies', '/Movies/Recommendations', keyArgs] as const
}

export function getMoviesRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>['error'], null>,
>(options?: Parameters<typeof client.Movies.Recommendations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesRecommendationsQueryKey>
  >({
    queryKey: getMoviesRecommendationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Movies.Recommendations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMoviesRecommendations<
  TData = Extract<
    Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Movies.Recommendations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesRecommendationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMusicGenresGenreNameQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{genreName}', params, keyArgs] as const
}

export function getMusicGenresGenreNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMusicGenresGenreNameQueryKey>
  >({
    queryKey: getMusicGenresGenreNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenresGenreName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.MusicGenres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMusicGenresGenreNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMusicGenresGenreNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPackagesQueryKey() {
  return ['Packages', '/Packages'] as const
}

export function getPackagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Packages.get>>['error'], null>,
>(options?: Parameters<typeof client.Packages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPackagesQueryKey>
  >({
    queryKey: getPackagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPackages<
  TData = Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Packages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPackagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Packages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPackagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPackagesNameQueryKey(
  params: Parameters<typeof client.Packages>[0],
  options?: Parameters<ReturnType<typeof client.Packages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Packages', '/Packages/{name}', params, keyArgs] as const
}

export function getPackagesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Packages>[0],
  options?: Parameters<ReturnType<typeof client.Packages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPackagesNameQueryKey>
  >({
    queryKey: getPackagesNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Packages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPackagesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Packages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPackagesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Packages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPackagesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostPackagesInstalledNameMutationKey() {
  return ['Packages', '/Packages/Installed/{name}', 'POST'] as const
}

export function getPostPackagesInstalledNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Packages.Installed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPackagesInstalledNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Packages.Installed(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPackagesInstalledName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Packages.Installed>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[1]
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
    const mutationDefaults = getPostPackagesInstalledNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePackagesInstallingPackageIdMutationKey() {
  return ['Packages', '/Packages/Installing/{packageId}', 'DELETE'] as const
}

export function getDeletePackagesInstallingPackageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Packages.Installing>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePackagesInstallingPackageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Packages.Installing(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePackagesInstallingPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Packages.Installing>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[1]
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
    const mutationDefaults = getDeletePackagesInstallingPackageIdMutationOptions<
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

export function getRepositoriesQueryKey() {
  return ['Repositories', '/Repositories'] as const
}

export function getRepositoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.get>>['error'], null>,
>(options?: Parameters<typeof client.Repositories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesQueryKey>
  >({
    queryKey: getRepositoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Repositories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRepositories<
  TData = Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRepositoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Repositories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRepositoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRepositoriesMutationKey() {
  return ['Repositories', '/Repositories', 'POST'] as const
}

export function getPostRepositoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Repositories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Repositories.post>[0]
      options?: Parameters<typeof client.Repositories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Repositories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Repositories.post>[0]
            options?: Parameters<typeof client.Repositories.post>[1]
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
    const mutationDefaults = getPostRepositoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPersonsQueryKey(options?: Parameters<typeof client.Persons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons', keyArgs] as const
}

export function getPersonsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Persons.get>>['error'], null>,
>(options?: Parameters<typeof client.Persons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPersonsQueryKey>
  >({
    queryKey: getPersonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Persons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPersons<
  TData = Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Persons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPersonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Persons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPersonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPersonsNameQueryKey(
  params: Parameters<typeof client.Persons>[0],
  options?: Parameters<ReturnType<typeof client.Persons>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}', params, keyArgs] as const
}

export function getPersonsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Persons>[0],
  options?: Parameters<ReturnType<typeof client.Persons>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPersonsNameQueryKey>
  >({
    queryKey: getPersonsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Persons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPersonsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Persons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPersonsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Persons>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPersonsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostPlaylistsMutationKey() {
  return ['Playlists', '/Playlists', 'POST'] as const
}

export function getPostPlaylistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Playlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Playlists.post>[0]
      options?: Parameters<typeof client.Playlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaylistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Playlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaylists<
  TError = Exclude<Awaited<ReturnType<typeof client.Playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Playlists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Playlists.post>[0]
            options?: Parameters<typeof client.Playlists.post>[1]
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

export function getPlaylistsPlaylistIdQueryKey(params: Parameters<typeof client.Playlists>[0]) {
  return ['Playlists', '/Playlists/{playlistId}', params] as const
}

export function getPlaylistsPlaylistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Playlists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Playlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Playlists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Playlists>['get']>[0]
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

export function getPostPlaylistsPlaylistIdMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}', 'POST'] as const
}

export function getPostPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Playlists>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Playlists>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Playlists>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Playlists(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaylistsPlaylistId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Playlists>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Playlists>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Playlists>['post']>[1]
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
    const mutationDefaults = getPostPlaylistsPlaylistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdItemsQueryKey(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{playlistId}/Items', params, keyArgs] as const
}

export function getPlaylistsPlaylistIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdItemsQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Playlists(params)
        .Items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsPlaylistIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPlaylistsPlaylistIdItemsMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items', 'POST'] as const
}

export function getPostPlaylistsPlaylistIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaylistsPlaylistIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Playlists(params).Items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[1]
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
    const mutationDefaults = getPostPlaylistsPlaylistIdItemsMutationOptions<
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

export function getDeletePlaylistsPlaylistIdItemsMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items', 'DELETE'] as const
}

export function getDeletePlaylistsPlaylistIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Playlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlaylistsPlaylistIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Playlists(params).Items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[1]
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
    const mutationDefaults = getDeletePlaylistsPlaylistIdItemsMutationOptions<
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

export function getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}', 'POST'] as const
}

export function getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Playlists>[0],
  params2: Parameters<ReturnType<typeof client.Playlists>['Items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Playlists(params)
        .Items(params2)
        .Move(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaylistsPlaylistIdItemsItemIdMoveNewIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  params2: () => Parameters<ReturnType<typeof client.Playlists>['Items']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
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
    const mutationDefaults = getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdUsersQueryKey(
  params: Parameters<typeof client.Playlists>[0],
) {
  return ['Playlists', '/Playlists/{playlistId}/Users', params] as const
}

export function getPlaylistsPlaylistIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['Users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Playlists>['Users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdUsersQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Playlists(params)
        .Users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['Users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Playlists>['Users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsPlaylistIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdUsersUserIdQueryKey(
  params: Parameters<typeof client.Playlists>[0],
  params2: Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
) {
  return ['Playlists', '/Playlists/{playlistId}/Users/{userId}', params, params2] as const
}

export function getPlaylistsPlaylistIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  params2: Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsPlaylistIdUsersUserIdQueryKey>
  >({
    queryKey: getPlaylistsPlaylistIdUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Playlists(params)
        .Users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsPlaylistIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  params2: () => Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaylistsPlaylistIdUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlaylistsPlaylistIdUsersUserIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPlaylistsPlaylistIdUsersUserIdMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}/Users/{userId}', 'POST'] as const
}

export function getPostPlaylistsPlaylistIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Playlists>[0],
  params2: Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlaylistsPlaylistIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Playlists(params).Users(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlaylistsPlaylistIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  params2: () => Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Playlists>['Users']>['post']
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
    const mutationDefaults = getPostPlaylistsPlaylistIdUsersUserIdMutationOptions<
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

export function getDeletePlaylistsPlaylistIdUsersUserIdMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}/Users/{userId}', 'DELETE'] as const
}

export function getDeletePlaylistsPlaylistIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Playlists>[0],
  params2: Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlaylistsPlaylistIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Playlists(params).Users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePlaylistsPlaylistIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Playlists>[0],
  params2: () => Parameters<ReturnType<typeof client.Playlists>['Users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Playlists>['Users']>['delete']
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
    const mutationDefaults = getDeletePlaylistsPlaylistIdUsersUserIdMutationOptions<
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

export function getPostSessionsPlayingMutationKey() {
  return ['Sessions', '/Sessions/Playing', 'POST'] as const
}

export function getPostSessionsPlayingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Sessions.Playing.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Sessions.Playing.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsPlayingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Playing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsPlaying<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Playing.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Sessions.Playing.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.post>[1]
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
    const mutationDefaults = getPostSessionsPlayingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsPlayingPingMutationKey() {
  return ['Sessions', '/Sessions/Playing/Ping', 'POST'] as const
}

export function getPostSessionsPlayingPingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Sessions.Playing.Ping.post>[0]
      options: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsPlayingPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Playing.Ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsPlayingPing<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Sessions.Playing.Ping.post>[0]
            options: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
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
    const mutationDefaults = getPostSessionsPlayingPingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsPlayingProgressMutationKey() {
  return ['Sessions', '/Sessions/Playing/Progress', 'POST'] as const
}

export function getPostSessionsPlayingProgressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Sessions.Playing.Progress.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.Progress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsPlayingProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Playing.Progress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsPlayingProgress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Sessions.Playing.Progress.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.Progress.post>[1]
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
    const mutationDefaults = getPostSessionsPlayingProgressMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsPlayingStoppedMutationKey() {
  return ['Sessions', '/Sessions/Playing/Stopped', 'POST'] as const
}

export function getPostSessionsPlayingStoppedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Sessions.Playing.Stopped.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.Stopped.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsPlayingStoppedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Playing.Stopped.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsPlayingStopped<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Sessions.Playing.Stopped.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.Stopped.post>[1]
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
    const mutationDefaults = getPostSessionsPlayingStoppedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserPlayedItemsItemIdMutationKey() {
  return ['UserPlayedItems', '/UserPlayedItems/{itemId}', 'POST'] as const
}

export function getPostUserPlayedItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserPlayedItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.UserPlayedItems>['post']>[0]
      options?: Parameters<ReturnType<typeof client.UserPlayedItems>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserPlayedItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserPlayedItems(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserPlayedItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserPlayedItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.UserPlayedItems>['post']>[0]
            options?: Parameters<ReturnType<typeof client.UserPlayedItems>['post']>[1]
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
    const mutationDefaults = getPostUserPlayedItemsItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserPlayedItemsItemIdMutationKey() {
  return ['UserPlayedItems', '/UserPlayedItems/{itemId}', 'DELETE'] as const
}

export function getDeleteUserPlayedItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserPlayedItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.UserPlayedItems>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.UserPlayedItems>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserPlayedItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserPlayedItems(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserPlayedItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserPlayedItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserPlayedItems>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.UserPlayedItems>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.UserPlayedItems>['delete']>[1]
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
    const mutationDefaults = getDeleteUserPlayedItemsItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPluginsQueryKey() {
  return ['Plugins', '/Plugins'] as const
}

export function getPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.Plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsQueryKey>
  >({
    queryKey: getPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Plugins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeletePluginsPluginIdMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}', 'DELETE'] as const
}

export function getDeletePluginsPluginIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Plugins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Plugins>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Plugins>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePluginsPluginIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePluginsPluginId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Plugins>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Plugins>['delete']>[1]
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
    const mutationDefaults = getDeletePluginsPluginIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePluginsPluginIdVersionMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}/{version}', 'DELETE'] as const
}

export function getDeletePluginsPluginIdVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePluginsPluginIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePluginsPluginIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  params2: () => Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[1]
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
    const mutationDefaults = getDeletePluginsPluginIdVersionMutationOptions<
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

export function getPostPluginsPluginIdVersionDisableMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}/{version}/Disable', 'POST'] as const
}

export function getPostPluginsPluginIdVersionDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsPluginIdVersionDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins(params)(params2).Disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPluginsPluginIdVersionDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  params2: () => Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']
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
    const mutationDefaults = getPostPluginsPluginIdVersionDisableMutationOptions<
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

export function getPostPluginsPluginIdVersionEnableMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}/{version}/Enable', 'POST'] as const
}

export function getPostPluginsPluginIdVersionEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsPluginIdVersionEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins(params)(params2).Enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPluginsPluginIdVersionEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  params2: () => Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[1]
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
    const mutationDefaults = getPostPluginsPluginIdVersionEnableMutationOptions<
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

export function getPluginsPluginIdVersionImageQueryKey(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
) {
  return ['Plugins', '/Plugins/{pluginId}/{version}/Image', params, params2] as const
}

export function getPluginsPluginIdVersionImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsPluginIdVersionImageQueryKey>
  >({
    queryKey: getPluginsPluginIdVersionImageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Plugins(params)(params2)
        .Image.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsPluginIdVersionImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  params2: () => Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsPluginIdVersionImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPluginsPluginIdVersionImageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPluginsPluginIdConfigurationQueryKey(
  params: Parameters<typeof client.Plugins>[0],
) {
  return ['Plugins', '/Plugins/{pluginId}/Configuration', params] as const
}

export function getPluginsPluginIdConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsPluginIdConfigurationQueryKey>
  >({
    queryKey: getPluginsPluginIdConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Plugins(params)
        .Configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsPluginIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsPluginIdConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPluginsPluginIdConfigurationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPluginsPluginIdConfigurationMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}/Configuration', 'POST'] as const
}

export function getPostPluginsPluginIdConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Plugins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsPluginIdConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins(params).Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPluginsPluginIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[1]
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
    const mutationDefaults = getPostPluginsPluginIdConfigurationMutationOptions<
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

export function getPostPluginsPluginIdManifestMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}/Manifest', 'POST'] as const
}

export function getPostPluginsPluginIdManifestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Plugins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsPluginIdManifestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins(params).Manifest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPluginsPluginIdManifest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Plugins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[1]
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
    const mutationDefaults = getPostPluginsPluginIdManifestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuickConnectAuthorizeMutationKey() {
  return ['QuickConnect', '/QuickConnect/Authorize', 'POST'] as const
}

export function getPostQuickConnectAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.QuickConnect.Authorize.post>[0]
      options: Parameters<typeof client.QuickConnect.Authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QuickConnect.Authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuickConnectAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.QuickConnect.Authorize.post>[0]
            options: Parameters<typeof client.QuickConnect.Authorize.post>[1]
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
    const mutationDefaults = getPostQuickConnectAuthorizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuickConnectConnectQueryKey(
  options: Parameters<typeof client.QuickConnect.Connect.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['QuickConnect', '/QuickConnect/Connect', keyArgs] as const
}

export function getQuickConnectConnectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>['error'], null>,
>(options: Parameters<typeof client.QuickConnect.Connect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuickConnectConnectQueryKey>
  >({
    queryKey: getQuickConnectConnectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.QuickConnect.Connect.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuickConnectConnect<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuickConnectConnectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.QuickConnect.Connect.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuickConnectConnectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQuickConnectEnabledQueryKey() {
  return ['QuickConnect', '/QuickConnect/Enabled'] as const
}

export function getQuickConnectEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Enabled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Enabled.get>>['error'], null>,
>(options?: Parameters<typeof client.QuickConnect.Enabled.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Enabled.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuickConnectEnabledQueryKey>
  >({
    queryKey: getQuickConnectEnabledQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.QuickConnect.Enabled.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuickConnectEnabled<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Enabled.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Enabled.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Enabled.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuickConnectEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.QuickConnect.Enabled.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuickConnectEnabledQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuickConnectInitiateMutationKey() {
  return ['QuickConnect', '/QuickConnect/Initiate', 'POST'] as const
}

export function getPostQuickConnectInitiateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Initiate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.QuickConnect.Initiate.post>[0]
      options?: Parameters<typeof client.QuickConnect.Initiate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectInitiateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QuickConnect.Initiate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuickConnectInitiate<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Initiate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.QuickConnect.Initiate.post>[0]
            options?: Parameters<typeof client.QuickConnect.Initiate.post>[1]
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
    const mutationDefaults = getPostQuickConnectInitiateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getItemsItemIdRemoteImagesQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/RemoteImages', params, keyArgs] as const
}

export function getItemsItemIdRemoteImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdRemoteImagesQueryKey>
  >({
    queryKey: getItemsItemIdRemoteImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .RemoteImages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdRemoteImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdRemoteImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdRemoteImagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsItemIdRemoteImagesDownloadMutationKey() {
  return ['Items', '/Items/{itemId}/RemoteImages/Download', 'POST'] as const
}

export function getPostItemsItemIdRemoteImagesDownloadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>[0]
      options: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdRemoteImagesDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Items(params).RemoteImages.Download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdRemoteImagesDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.Items>['RemoteImages']['Download']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.Items>['RemoteImages']['Download']['post']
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
    const mutationDefaults = getPostItemsItemIdRemoteImagesDownloadMutationOptions<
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

export function getItemsItemIdRemoteImagesProvidersQueryKey(
  params: Parameters<typeof client.Items>[0],
) {
  return ['Items', '/Items/{itemId}/RemoteImages/Providers', params] as const
}

export function getItemsItemIdRemoteImagesProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdRemoteImagesProvidersQueryKey>
  >({
    queryKey: getItemsItemIdRemoteImagesProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .RemoteImages.Providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdRemoteImagesProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdRemoteImagesProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdRemoteImagesProvidersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getScheduledTasksQueryKey(
  options?: Parameters<typeof client.ScheduledTasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ScheduledTasks', '/ScheduledTasks', keyArgs] as const
}

export function getScheduledTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ScheduledTasks.get>>['error'], null>,
>(options?: Parameters<typeof client.ScheduledTasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduledTasksQueryKey>
  >({
    queryKey: getScheduledTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ScheduledTasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createScheduledTasks<
  TData = Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ScheduledTasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getScheduledTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ScheduledTasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScheduledTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getScheduledTasksTaskIdQueryKey(
  params: Parameters<typeof client.ScheduledTasks>[0],
) {
  return ['ScheduledTasks', '/ScheduledTasks/{taskId}', params] as const
}

export function getScheduledTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ScheduledTasks>[0],
  options?: Parameters<ReturnType<typeof client.ScheduledTasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScheduledTasksTaskIdQueryKey>
  >({
    queryKey: getScheduledTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ScheduledTasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createScheduledTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ScheduledTasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScheduledTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ScheduledTasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScheduledTasksTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostScheduledTasksTaskIdTriggersMutationKey() {
  return ['ScheduledTasks', '/ScheduledTasks/{taskId}/Triggers', 'POST'] as const
}

export function getPostScheduledTasksTaskIdTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ScheduledTasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduledTasksTaskIdTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ScheduledTasks(params).Triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostScheduledTasksTaskIdTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ScheduledTasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[1]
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
    const mutationDefaults = getPostScheduledTasksTaskIdTriggersMutationOptions<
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

export function getPostScheduledTasksRunningTaskIdMutationKey() {
  return ['ScheduledTasks', '/ScheduledTasks/Running/{taskId}', 'POST'] as const
}

export function getPostScheduledTasksRunningTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ScheduledTasks.Running>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduledTasksRunningTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ScheduledTasks.Running(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostScheduledTasksRunningTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ScheduledTasks.Running>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[0]
            options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[1]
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
    const mutationDefaults = getPostScheduledTasksRunningTaskIdMutationOptions<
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

export function getDeleteScheduledTasksRunningTaskIdMutationKey() {
  return ['ScheduledTasks', '/ScheduledTasks/Running/{taskId}', 'DELETE'] as const
}

export function getDeleteScheduledTasksRunningTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ScheduledTasks.Running>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScheduledTasksRunningTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ScheduledTasks.Running(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteScheduledTasksRunningTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ScheduledTasks.Running>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[1]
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
    const mutationDefaults = getDeleteScheduledTasksRunningTaskIdMutationOptions<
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

export function getSearchHintsQueryKey(options: Parameters<typeof client.Search.Hints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search/Hints', keyArgs] as const
}

export function getSearchHintsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Hints.get>>['error'], null>,
>(options: Parameters<typeof client.Search.Hints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchHintsQueryKey>
  >({
    queryKey: getSearchHintsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Search.Hints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchHints<
  TData = Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Hints.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchHintsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Search.Hints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchHintsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthPasswordResetProvidersQueryKey() {
  return ['Auth', '/Auth/PasswordResetProviders'] as const
}

export function getAuthPasswordResetProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Auth.PasswordResetProviders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthPasswordResetProvidersQueryKey>
  >({
    queryKey: getAuthPasswordResetProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Auth.PasswordResetProviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthPasswordResetProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthPasswordResetProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Auth.PasswordResetProviders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthPasswordResetProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthProvidersQueryKey() {
  return ['Auth', '/Auth/Providers'] as const
}

export function getAuthProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Providers.get>>['error'], null>,
>(options?: Parameters<typeof client.Auth.Providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthProvidersQueryKey>
  >({
    queryKey: getAuthProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Auth.Providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthProviders<
  TData = Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Auth.Providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSessionsQueryKey(options?: Parameters<typeof client.Sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Sessions', '/Sessions', keyArgs] as const
}

export function getSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.Sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsQueryKey>
  >({
    queryKey: getSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSessions<
  TData = Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSessionsSessionIdCommandMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Command', 'POST'] as const
}

export function getPostSessionsSessionIdCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).Command.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[1]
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
    const mutationDefaults = getPostSessionsSessionIdCommandMutationOptions<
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

export function getPostSessionsSessionIdCommandCommandMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Command/{command}', 'POST'] as const
}

export function getPostSessionsSessionIdCommandCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['Command']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdCommandCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).Command(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdCommandCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  params2: () => Parameters<ReturnType<typeof client.Sessions>['Command']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']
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
    const mutationDefaults = getPostSessionsSessionIdCommandCommandMutationOptions<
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

export function getPostSessionsSessionIdMessageMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Message', 'POST'] as const
}

export function getPostSessionsSessionIdMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).Message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdMessage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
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
    const mutationDefaults = getPostSessionsSessionIdMessageMutationOptions<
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

export function getPostSessionsSessionIdPlayingMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Playing', 'POST'] as const
}

export function getPostSessionsSessionIdPlayingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[0]
      options: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdPlayingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).Playing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdPlaying<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[0]
            options: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[1]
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
    const mutationDefaults = getPostSessionsSessionIdPlayingMutationOptions<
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

export function getPostSessionsSessionIdPlayingCommandMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Playing/{command}', 'POST'] as const
}

export function getPostSessionsSessionIdPlayingCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['Playing']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdPlayingCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).Playing(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdPlayingCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  params2: () => Parameters<ReturnType<typeof client.Sessions>['Playing']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']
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
    const mutationDefaults = getPostSessionsSessionIdPlayingCommandMutationOptions<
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

export function getPostSessionsSessionIdSystemCommandMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/System/{command}', 'POST'] as const
}

export function getPostSessionsSessionIdSystemCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['System']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdSystemCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).System(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdSystemCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  params2: () => Parameters<ReturnType<typeof client.Sessions>['System']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['System']>['post']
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
    const mutationDefaults = getPostSessionsSessionIdSystemCommandMutationOptions<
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

export function getPostSessionsSessionIdUserUserIdMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/User/{userId}', 'POST'] as const
}

export function getPostSessionsSessionIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['User']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).User(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  params2: () => Parameters<ReturnType<typeof client.Sessions>['User']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[1]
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
    const mutationDefaults = getPostSessionsSessionIdUserUserIdMutationOptions<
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

export function getDeleteSessionsSessionIdUserUserIdMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/User/{userId}', 'DELETE'] as const
}

export function getDeleteSessionsSessionIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['User']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsSessionIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).User(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSessionsSessionIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  params2: () => Parameters<ReturnType<typeof client.Sessions>['User']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']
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
    const mutationDefaults = getDeleteSessionsSessionIdUserUserIdMutationOptions<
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

export function getPostSessionsSessionIdViewingMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Viewing', 'POST'] as const
}

export function getPostSessionsSessionIdViewingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[0]
      options: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdViewingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions(params).Viewing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsSessionIdViewing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[0]
            options: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[1]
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
    const mutationDefaults = getPostSessionsSessionIdViewingMutationOptions<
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

export function getPostSessionsCapabilitiesMutationKey() {
  return ['Sessions', '/Sessions/Capabilities', 'POST'] as const
}

export function getPostSessionsCapabilitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Sessions.Capabilities.post>[0]
      options?: Parameters<typeof client.Sessions.Capabilities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsCapabilitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Capabilities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Sessions.Capabilities.post>[0]
            options?: Parameters<typeof client.Sessions.Capabilities.post>[1]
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
    const mutationDefaults = getPostSessionsCapabilitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsCapabilitiesFullMutationKey() {
  return ['Sessions', '/Sessions/Capabilities/Full', 'POST'] as const
}

export function getPostSessionsCapabilitiesFullMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Sessions.Capabilities.Full.post>[0]
      options?: Parameters<typeof client.Sessions.Capabilities.Full.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsCapabilitiesFullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Capabilities.Full.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsCapabilitiesFull<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Sessions.Capabilities.Full.post>[0]
            options?: Parameters<typeof client.Sessions.Capabilities.Full.post>[1]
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
    const mutationDefaults = getPostSessionsCapabilitiesFullMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsLogoutMutationKey() {
  return ['Sessions', '/Sessions/Logout', 'POST'] as const
}

export function getPostSessionsLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Sessions.Logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Sessions.Logout.post>[0]
      options?: Parameters<typeof client.Sessions.Logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Sessions.Logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Sessions.Logout.post>[0]
            options?: Parameters<typeof client.Sessions.Logout.post>[1]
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
    const mutationDefaults = getPostSessionsLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsViewingMutationKey() {
  return ['Sessions', '/Sessions/Viewing', 'POST'] as const
}

export function getPostSessionsViewingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Sessions.Viewing.post>[0]
      options: Parameters<typeof client.Sessions.Viewing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsViewingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Sessions.Viewing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsViewing<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Sessions.Viewing.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Sessions.Viewing.post>[0]
            options: Parameters<typeof client.Sessions.Viewing.post>[1]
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
    const mutationDefaults = getPostSessionsViewingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStartupCompleteMutationKey() {
  return ['Startup', '/Startup/Complete', 'POST'] as const
}

export function getPostStartupCompleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Complete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.Complete.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Startup.Complete.post>[0]
      options?: Parameters<typeof client.Startup.Complete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartupCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Startup.Complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartupComplete<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Complete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.Complete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Startup.Complete.post>[0]
            options?: Parameters<typeof client.Startup.Complete.post>[1]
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
    const mutationDefaults = getPostStartupCompleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStartupConfigurationQueryKey() {
  return ['Startup', '/Startup/Configuration'] as const
}

export function getStartupConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.get>>['error'], null>,
>(options?: Parameters<typeof client.Startup.Configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.Configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStartupConfigurationQueryKey>
  >({
    queryKey: getStartupConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Startup.Configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStartupConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStartupConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Startup.Configuration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStartupConfigurationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStartupConfigurationMutationKey() {
  return ['Startup', '/Startup/Configuration', 'POST'] as const
}

export function getPostStartupConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.Configuration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Startup.Configuration.post>[0]
      options?: Parameters<typeof client.Startup.Configuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartupConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Startup.Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartupConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.Configuration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Startup.Configuration.post>[0]
            options?: Parameters<typeof client.Startup.Configuration.post>[1]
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
    const mutationDefaults = getPostStartupConfigurationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStartupFirstUserQueryKey() {
  return ['Startup', '/Startup/FirstUser'] as const
}

export function getStartupFirstUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Startup.FirstUser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>['error'], null>,
>(options?: Parameters<typeof client.Startup.FirstUser.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStartupFirstUserQueryKey>
  >({
    queryKey: getStartupFirstUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Startup.FirstUser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStartupFirstUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.Startup.FirstUser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.FirstUser.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStartupFirstUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Startup.FirstUser.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStartupFirstUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStartupRemoteAccessMutationKey() {
  return ['Startup', '/Startup/RemoteAccess', 'POST'] as const
}

export function getPostStartupRemoteAccessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Startup.RemoteAccess.post>[0]
      options?: Parameters<typeof client.Startup.RemoteAccess.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartupRemoteAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Startup.RemoteAccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartupRemoteAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Startup.RemoteAccess.post>[0]
            options?: Parameters<typeof client.Startup.RemoteAccess.post>[1]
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
    const mutationDefaults = getPostStartupRemoteAccessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStartupUserQueryKey() {
  return ['Startup', '/Startup/User'] as const
}

export function getStartupUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.get>>['error'], null>,
>(options?: Parameters<typeof client.Startup.User.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStartupUserQueryKey>
  >({
    queryKey: getStartupUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Startup.User.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStartupUser<
  TData = Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStartupUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Startup.User.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStartupUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStartupUserMutationKey() {
  return ['Startup', '/Startup/User', 'POST'] as const
}

export function getPostStartupUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Startup.User.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Startup.User.post>[0]
      options?: Parameters<typeof client.Startup.User.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartupUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Startup.User.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartupUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Startup.User.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Startup.User.post>[0]
            options?: Parameters<typeof client.Startup.User.post>[1]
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
    const mutationDefaults = getPostStartupUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStudiosQueryKey(options?: Parameters<typeof client.Studios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios', keyArgs] as const
}

export function getStudiosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Studios.get>>['error'], null>,
>(options?: Parameters<typeof client.Studios.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStudiosQueryKey>
  >({
    queryKey: getStudiosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Studios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStudios<
  TData = Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Studios.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStudiosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Studios.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStudiosNameQueryKey(
  params: Parameters<typeof client.Studios>[0],
  options?: Parameters<ReturnType<typeof client.Studios>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}', params, keyArgs] as const
}

export function getStudiosNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Studios>[0],
  options?: Parameters<ReturnType<typeof client.Studios>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStudiosNameQueryKey>
  >({
    queryKey: getStudiosNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Studios(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStudiosName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Studios>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudiosNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Studios>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudiosNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFallbackFontFontsQueryKey() {
  return ['FallbackFont', '/FallbackFont/Fonts'] as const
}

export function getFallbackFontFontsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>['error'], null>,
>(options?: Parameters<typeof client.FallbackFont.Fonts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFallbackFontFontsQueryKey>
  >({
    queryKey: getFallbackFontFontsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FallbackFont.Fonts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFallbackFontFonts<
  TData = Extract<
    Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFallbackFontFontsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FallbackFont.Fonts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFallbackFontFontsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFallbackFontFontsNameQueryKey(
  params: Parameters<typeof client.FallbackFont.Fonts>[0],
) {
  return ['FallbackFont', '/FallbackFont/Fonts/{name}', params] as const
}

export function getFallbackFontFontsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.FallbackFont.Fonts>[0],
  options?: Parameters<ReturnType<typeof client.FallbackFont.Fonts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFallbackFontFontsNameQueryKey>
  >({
    queryKey: getFallbackFontFontsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FallbackFont.Fonts(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFallbackFontFontsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.FallbackFont.Fonts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFallbackFontFontsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.FallbackFont.Fonts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFallbackFontFontsNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/RemoteSearch/Subtitles/{language}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getItemsItemIdRemoteSearchSubtitlesLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey>
  >({
    queryKey: getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .RemoteSearch.Subtitles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdRemoteSearchSubtitlesLanguage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdRemoteSearchSubtitlesLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdMutationKey() {
  return ['Items', '/Items/{itemId}/RemoteSearch/Subtitles/{subtitleId}', 'POST'] as const
}

export function getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Items(params)
        .RemoteSearch.Subtitles(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostItemsItemIdRemoteSearchSubtitlesSubtitleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Items>[0],
  params2: () => Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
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
    const mutationDefaults = getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdMutationOptions<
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

export function getProvidersSubtitlesSubtitlesSubtitleIdQueryKey(
  params: Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
) {
  return ['Providers', '/Providers/Subtitles/Subtitles/{subtitleId}', params] as const
}

export function getProvidersSubtitlesSubtitlesSubtitleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
  options?: Parameters<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersSubtitlesSubtitlesSubtitleIdQueryKey>
  >({
    queryKey: getProvidersSubtitlesSubtitlesSubtitleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Providers.Subtitles.Subtitles(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProvidersSubtitlesSubtitlesSubtitleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProvidersSubtitlesSubtitlesSubtitleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProvidersSubtitlesSubtitlesSubtitleIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Videos',
    '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/subtitles.m3u8',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Videos>>['Subtitles']
        >['subtitles.m3u8']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Videos>>['Subtitles']
        >['subtitles.m3u8']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Videos>>['Subtitles']
          >['subtitles.m3u8']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey>
  >({
    queryKey: getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)(params2)
        .Subtitles(params3)
        ['subtitles.m3u8'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Videos>>['Subtitles']
        >['subtitles.m3u8']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Videos>>['Subtitles']
        >['subtitles.m3u8']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  params2: () => Parameters<ReturnType<typeof client.Videos>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.Videos>>['Subtitles']
                >['subtitles.m3u8']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosItemIdSubtitlesMutationKey() {
  return ['Videos', '/Videos/{itemId}/Subtitles', 'POST'] as const
}

export function getPostVideosItemIdSubtitlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosItemIdSubtitlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Videos(params).Subtitles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosItemIdSubtitles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[1]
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
    const mutationDefaults = getPostVideosItemIdSubtitlesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVideosItemIdSubtitlesIndexMutationKey() {
  return ['Videos', '/Videos/{itemId}/Subtitles/{index}', 'DELETE'] as const
}

export function getDeleteVideosItemIdSubtitlesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['Subtitles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosItemIdSubtitlesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Videos(params).Subtitles(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosItemIdSubtitlesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Videos>[0],
  params2: () => Parameters<ReturnType<typeof client.Videos>['Subtitles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']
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
    const mutationDefaults = getDeleteVideosItemIdSubtitlesIndexMutationOptions<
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

export function getItemsSuggestionsQueryKey(
  options?: Parameters<typeof client.Items.Suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Suggestions', keyArgs] as const
}

export function getItemsSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Items.Suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.Suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.Suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsSuggestionsQueryKey>
  >({
    queryKey: getItemsSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.Suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Items.Suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Suggestions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.Suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsSuggestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Suggestions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsSuggestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSyncPlayIdQueryKey(params: Parameters<typeof client.SyncPlay>[0]) {
  return ['SyncPlay', '/SyncPlay/{id}', params] as const
}

export function getSyncPlayIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SyncPlay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SyncPlay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.SyncPlay>[0],
  options?: Parameters<ReturnType<typeof client.SyncPlay>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SyncPlay>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncPlayIdQueryKey>
  >({
    queryKey: getSyncPlayIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .SyncPlay(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSyncPlayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SyncPlay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SyncPlay>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.SyncPlay>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SyncPlay>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncPlayIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SyncPlay>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncPlayIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSyncPlayBufferingMutationKey() {
  return ['SyncPlay', '/SyncPlay/Buffering', 'POST'] as const
}

export function getPostSyncPlayBufferingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.Buffering.post>[0]
      options?: Parameters<typeof client.SyncPlay.Buffering.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayBufferingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Buffering.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayBuffering<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Buffering.post>[0]
            options?: Parameters<typeof client.SyncPlay.Buffering.post>[1]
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
    const mutationDefaults = getPostSyncPlayBufferingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayJoinMutationKey() {
  return ['SyncPlay', '/SyncPlay/Join', 'POST'] as const
}

export function getPostSyncPlayJoinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.Join.post>[0]
      options?: Parameters<typeof client.SyncPlay.Join.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayJoin<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Join.post>[0]
            options?: Parameters<typeof client.SyncPlay.Join.post>[1]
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
    const mutationDefaults = getPostSyncPlayJoinMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayLeaveMutationKey() {
  return ['SyncPlay', '/SyncPlay/Leave', 'POST'] as const
}

export function getPostSyncPlayLeaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.SyncPlay.Leave.post>[0]
      options?: Parameters<typeof client.SyncPlay.Leave.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayLeave<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Leave.post>[0]
            options?: Parameters<typeof client.SyncPlay.Leave.post>[1]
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
    const mutationDefaults = getPostSyncPlayLeaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSyncPlayListQueryKey() {
  return ['SyncPlay', '/SyncPlay/List'] as const
}

export function getSyncPlayListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.List.get>>['error'], null>,
>(options?: Parameters<typeof client.SyncPlay.List.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSyncPlayListQueryKey>
  >({
    queryKey: getSyncPlayListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.SyncPlay.List.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSyncPlayList<
  TData = Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.List.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSyncPlayListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.SyncPlay.List.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncPlayListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSyncPlayMovePlaylistItemMutationKey() {
  return ['SyncPlay', '/SyncPlay/MovePlaylistItem', 'POST'] as const
}

export function getPostSyncPlayMovePlaylistItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayMovePlaylistItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.MovePlaylistItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayMovePlaylistItem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[1]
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
    const mutationDefaults = getPostSyncPlayMovePlaylistItemMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayNewMutationKey() {
  return ['SyncPlay', '/SyncPlay/New', 'POST'] as const
}

export function getPostSyncPlayNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.New.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.New.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.New.post>[0]
      options?: Parameters<typeof client.SyncPlay.New.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.New.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayNew<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.New.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.New.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.New.post>[0]
            options?: Parameters<typeof client.SyncPlay.New.post>[1]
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
    const mutationDefaults = getPostSyncPlayNewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayNextItemMutationKey() {
  return ['SyncPlay', '/SyncPlay/NextItem', 'POST'] as const
}

export function getPostSyncPlayNextItemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.NextItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.NextItem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayNextItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.NextItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayNextItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.NextItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.NextItem.post>[1]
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
    const mutationDefaults = getPostSyncPlayNextItemMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayPauseMutationKey() {
  return ['SyncPlay', '/SyncPlay/Pause', 'POST'] as const
}

export function getPostSyncPlayPauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.SyncPlay.Pause.post>[0]
      options?: Parameters<typeof client.SyncPlay.Pause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayPause<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Pause.post>[0]
            options?: Parameters<typeof client.SyncPlay.Pause.post>[1]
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
    const mutationDefaults = getPostSyncPlayPauseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayPingMutationKey() {
  return ['SyncPlay', '/SyncPlay/Ping', 'POST'] as const
}

export function getPostSyncPlayPingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.Ping.post>[0]
      options?: Parameters<typeof client.SyncPlay.Ping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayPing<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Ping.post>[0]
            options?: Parameters<typeof client.SyncPlay.Ping.post>[1]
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
    const mutationDefaults = getPostSyncPlayPingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayPreviousItemMutationKey() {
  return ['SyncPlay', '/SyncPlay/PreviousItem', 'POST'] as const
}

export function getPostSyncPlayPreviousItemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.PreviousItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.PreviousItem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayPreviousItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.PreviousItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayPreviousItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.PreviousItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.PreviousItem.post>[1]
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
    const mutationDefaults = getPostSyncPlayPreviousItemMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayQueueMutationKey() {
  return ['SyncPlay', '/SyncPlay/Queue', 'POST'] as const
}

export function getPostSyncPlayQueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.Queue.post>[0]
      options?: Parameters<typeof client.SyncPlay.Queue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Queue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Queue.post>[0]
            options?: Parameters<typeof client.SyncPlay.Queue.post>[1]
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
    const mutationDefaults = getPostSyncPlayQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayReadyMutationKey() {
  return ['SyncPlay', '/SyncPlay/Ready', 'POST'] as const
}

export function getPostSyncPlayReadyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.Ready.post>[0]
      options?: Parameters<typeof client.SyncPlay.Ready.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayReadyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Ready.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayReady<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Ready.post>[0]
            options?: Parameters<typeof client.SyncPlay.Ready.post>[1]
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
    const mutationDefaults = getPostSyncPlayReadyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayRemoveFromPlaylistMutationKey() {
  return ['SyncPlay', '/SyncPlay/RemoveFromPlaylist', 'POST'] as const
}

export function getPostSyncPlayRemoveFromPlaylistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[0]
      options?: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayRemoveFromPlaylistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.RemoveFromPlaylist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayRemoveFromPlaylist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[0]
            options?: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[1]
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
    const mutationDefaults = getPostSyncPlayRemoveFromPlaylistMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlaySeekMutationKey() {
  return ['SyncPlay', '/SyncPlay/Seek', 'POST'] as const
}

export function getPostSyncPlaySeekMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.Seek.post>[0]
      options?: Parameters<typeof client.SyncPlay.Seek.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlaySeekMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Seek.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlaySeek<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Seek.post>[0]
            options?: Parameters<typeof client.SyncPlay.Seek.post>[1]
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
    const mutationDefaults = getPostSyncPlaySeekMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlaySetIgnoreWaitMutationKey() {
  return ['SyncPlay', '/SyncPlay/SetIgnoreWait', 'POST'] as const
}

export function getPostSyncPlaySetIgnoreWaitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlaySetIgnoreWaitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.SetIgnoreWait.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlaySetIgnoreWait<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[1]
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
    const mutationDefaults = getPostSyncPlaySetIgnoreWaitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlaySetNewQueueMutationKey() {
  return ['SyncPlay', '/SyncPlay/SetNewQueue', 'POST'] as const
}

export function getPostSyncPlaySetNewQueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.SetNewQueue.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetNewQueue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlaySetNewQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.SetNewQueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlaySetNewQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.SetNewQueue.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetNewQueue.post>[1]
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
    const mutationDefaults = getPostSyncPlaySetNewQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlaySetPlaylistItemMutationKey() {
  return ['SyncPlay', '/SyncPlay/SetPlaylistItem', 'POST'] as const
}

export function getPostSyncPlaySetPlaylistItemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlaySetPlaylistItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.SetPlaylistItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlaySetPlaylistItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[1]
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
    const mutationDefaults = getPostSyncPlaySetPlaylistItemMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlaySetRepeatModeMutationKey() {
  return ['SyncPlay', '/SyncPlay/SetRepeatMode', 'POST'] as const
}

export function getPostSyncPlaySetRepeatModeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlaySetRepeatModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.SetRepeatMode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlaySetRepeatMode<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[1]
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
    const mutationDefaults = getPostSyncPlaySetRepeatModeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlaySetShuffleModeMutationKey() {
  return ['SyncPlay', '/SyncPlay/SetShuffleMode', 'POST'] as const
}

export function getPostSyncPlaySetShuffleModeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlaySetShuffleModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.SetShuffleMode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlaySetShuffleMode<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[1]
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
    const mutationDefaults = getPostSyncPlaySetShuffleModeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayStopMutationKey() {
  return ['SyncPlay', '/SyncPlay/Stop', 'POST'] as const
}

export function getPostSyncPlayStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.SyncPlay.Stop.post>[0]
      options?: Parameters<typeof client.SyncPlay.Stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayStop<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Stop.post>[0]
            options?: Parameters<typeof client.SyncPlay.Stop.post>[1]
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
    const mutationDefaults = getPostSyncPlayStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncPlayUnpauseMutationKey() {
  return ['SyncPlay', '/SyncPlay/Unpause', 'POST'] as const
}

export function getPostSyncPlayUnpauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.SyncPlay.Unpause.post>[0]
      options?: Parameters<typeof client.SyncPlay.Unpause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPlayUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SyncPlay.Unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncPlayUnpause<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Unpause.post>[0]
            options?: Parameters<typeof client.SyncPlay.Unpause.post>[1]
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
    const mutationDefaults = getPostSyncPlayUnpauseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemEndpointQueryKey() {
  return ['System', '/System/Endpoint'] as const
}

export function getSystemEndpointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Endpoint.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Endpoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemEndpointQueryKey>
  >({
    queryKey: getSystemEndpointQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Endpoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Endpoint.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemEndpointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Endpoint.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemEndpointQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemInfoQueryKey() {
  return ['System', '/System/Info'] as const
}

export function getSystemInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoQueryKey>
  >({
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemInfoPublicQueryKey() {
  return ['System', '/System/Info/Public'] as const
}

export function getSystemInfoPublicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Info.Public.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Public.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Info.Public.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Info.Public.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoPublicQueryKey>
  >({
    queryKey: getSystemInfoPublicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Info.Public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemInfoPublic<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Info.Public.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Public.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Info.Public.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemInfoPublicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Info.Public.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemInfoPublicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemInfoStorageQueryKey() {
  return ['System', '/System/Info/Storage'] as const
}

export function getSystemInfoStorageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Info.Storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Storage.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Info.Storage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Info.Storage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoStorageQueryKey>
  >({
    queryKey: getSystemInfoStorageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Info.Storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemInfoStorage<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Info.Storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Storage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Info.Storage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemInfoStorageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Info.Storage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemInfoStorageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemLogsQueryKey() {
  return ['System', '/System/Logs'] as const
}

export function getSystemLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemLogsQueryKey>
  >({
    queryKey: getSystemLogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemLogs<
  TData = Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemLogsLogQueryKey(
  options: Parameters<typeof client.System.Logs.Log.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['System', '/System/Logs/Log', keyArgs] as const
}

export function getSystemLogsLogQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.Log.get>>['error'], null>,
>(options: Parameters<typeof client.System.Logs.Log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemLogsLogQueryKey>
  >({
    queryKey: getSystemLogsLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Logs.Log.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemLogsLog<
  TData = Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.Log.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemLogsLogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.System.Logs.Log.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSystemLogsLogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemPingQueryKey() {
  return ['System', '/System/Ping'] as const
}

export function getSystemPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.get>>['error'], null>,
>(options?: Parameters<typeof client.System.Ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemPingQueryKey>
  >({
    queryKey: getSystemPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.Ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemPing<
  TData = Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Ping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSystemPingMutationKey() {
  return ['System', '/System/Ping', 'POST'] as const
}

export function getPostSystemPingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.System.Ping.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.System.Ping.post>[0]
      options?: Parameters<typeof client.System.Ping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.Ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemPing<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.System.Ping.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.System.Ping.post>[0]
            options?: Parameters<typeof client.System.Ping.post>[1]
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
    const mutationDefaults = getPostSystemPingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSystemRestartMutationKey() {
  return ['System', '/System/Restart', 'POST'] as const
}

export function getPostSystemRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.System.Restart.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.System.Restart.post>[0]
      options?: Parameters<typeof client.System.Restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.Restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.System.Restart.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.System.Restart.post>[0]
            options?: Parameters<typeof client.System.Restart.post>[1]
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
    const mutationDefaults = getPostSystemRestartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSystemShutdownMutationKey() {
  return ['System', '/System/Shutdown', 'POST'] as const
}

export function getPostSystemShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.System.Shutdown.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.System.Shutdown.post>[0]
      options?: Parameters<typeof client.System.Shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.Shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.System.Shutdown.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.System.Shutdown.post>[0]
            options?: Parameters<typeof client.System.Shutdown.post>[1]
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
    const mutationDefaults = getPostSystemShutdownMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGetUtcTimeQueryKey() {
  return ['GetUtcTime', '/GetUtcTime'] as const
}

export function getGetUtcTimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GetUtcTime.get>>['error'], null>,
>(options?: Parameters<typeof client.GetUtcTime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetUtcTimeQueryKey>
  >({
    queryKey: getGetUtcTimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GetUtcTime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetUtcTime<
  TData = Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GetUtcTime.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetUtcTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GetUtcTime.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetUtcTimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTrailersQueryKey(options?: Parameters<typeof client.Trailers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Trailers', '/Trailers', keyArgs] as const
}

export function getTrailersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Trailers.get>>['error'], null>,
>(options?: Parameters<typeof client.Trailers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrailersQueryKey>
  >({
    queryKey: getTrailersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Trailers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTrailers<
  TData = Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Trailers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTrailersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Trailers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrailersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVideosItemIdTrickplayWidthTilesM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['Trickplay']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Videos',
    '/Videos/{itemId}/Trickplay/{width}/tiles.m3u8',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVideosItemIdTrickplayWidthTilesM3u8QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['Trickplay']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdTrickplayWidthTilesM3u8QueryKey>
  >({
    queryKey: getVideosItemIdTrickplayWidthTilesM3u8QueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        .Trickplay(params2)
        ['tiles.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdTrickplayWidthTilesM3u8<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  params2: () => Parameters<ReturnType<typeof client.Videos>['Trickplay']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdTrickplayWidthTilesM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Videos>['Trickplay']>['tiles.m3u8']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosItemIdTrickplayWidthTilesM3u8QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getShowsSeriesIdEpisodesQueryKey(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{seriesId}/Episodes', params, keyArgs] as const
}

export function getShowsSeriesIdEpisodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsSeriesIdEpisodesQueryKey>
  >({
    queryKey: getShowsSeriesIdEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Shows(params)
        .Episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShowsSeriesIdEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsSeriesIdEpisodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsSeriesIdEpisodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getShowsSeriesIdSeasonsQueryKey(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{seriesId}/Seasons', params, keyArgs] as const
}

export function getShowsSeriesIdSeasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsSeriesIdSeasonsQueryKey>
  >({
    queryKey: getShowsSeriesIdSeasonsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Shows(params)
        .Seasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShowsSeriesIdSeasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsSeriesIdSeasonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsSeriesIdSeasonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getShowsNextUpQueryKey(options?: Parameters<typeof client.Shows.NextUp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/NextUp', keyArgs] as const
}

export function getShowsNextUpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.NextUp.get>>['error'], null>,
>(options?: Parameters<typeof client.Shows.NextUp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsNextUpQueryKey>
  >({
    queryKey: getShowsNextUpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shows.NextUp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShowsNextUp<
  TData = Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.NextUp.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShowsNextUpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shows.NextUp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsNextUpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getShowsUpcomingQueryKey(
  options?: Parameters<typeof client.Shows.Upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/Upcoming', keyArgs] as const
}

export function getShowsUpcomingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.Shows.Upcoming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsUpcomingQueryKey>
  >({
    queryKey: getShowsUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shows.Upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShowsUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShowsUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shows.Upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAudioItemIdUniversalQueryKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/universal', params, keyArgs] as const
}

export function getAudioItemIdUniversalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdUniversalQueryKey>
  >({
    queryKey: getAudioItemIdUniversalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .universal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdUniversal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdUniversalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAudioItemIdUniversalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeadAudioItemIdUniversalQueryKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/universal', params, keyArgs] as const
}

export function getHeadAudioItemIdUniversalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadAudioItemIdUniversalQueryKey>
  >({
    queryKey: getHeadAudioItemIdUniversalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .universal.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadAudioItemIdUniversal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadAudioItemIdUniversalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadAudioItemIdUniversalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersQueryKey(options?: Parameters<typeof client.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(options?: Parameters<typeof client.Users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersMutationKey() {
  return ['Users', '/Users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Users.post>[0]
      options?: Parameters<typeof client.Users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Users.post>[0]
            options?: Parameters<typeof client.Users.post>[1]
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
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUsersUserIdMutationKey() {
  return ['Users', '/Users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUserIdPolicyMutationKey() {
  return ['Users', '/Users/{userId}/Policy', 'POST'] as const
}

export function getPostUsersUserIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[1]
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
    const mutationDefaults = getPostUsersUserIdPolicyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersAuthenticateByNameMutationKey() {
  return ['Users', '/Users/AuthenticateByName', 'POST'] as const
}

export function getPostUsersAuthenticateByNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Users.AuthenticateByName.post>[0]
      options?: Parameters<typeof client.Users.AuthenticateByName.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersAuthenticateByNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.AuthenticateByName.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersAuthenticateByName<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Users.AuthenticateByName.post>[0]
            options?: Parameters<typeof client.Users.AuthenticateByName.post>[1]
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
    const mutationDefaults = getPostUsersAuthenticateByNameMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersAuthenticateWithQuickConnectMutationKey() {
  return ['Users', '/Users/AuthenticateWithQuickConnect', 'POST'] as const
}

export function getPostUsersAuthenticateWithQuickConnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[0]
      options?: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersAuthenticateWithQuickConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.AuthenticateWithQuickConnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersAuthenticateWithQuickConnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[0]
            options?: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[1]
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
    const mutationDefaults = getPostUsersAuthenticateWithQuickConnectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersConfigurationMutationKey() {
  return ['Users', '/Users/Configuration', 'POST'] as const
}

export function getPostUsersConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Users.Configuration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Users.Configuration.post>[0]
      options?: Parameters<typeof client.Users.Configuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Users.Configuration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Users.Configuration.post>[0]
            options?: Parameters<typeof client.Users.Configuration.post>[1]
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
    const mutationDefaults = getPostUsersConfigurationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersForgotPasswordMutationKey() {
  return ['Users', '/Users/ForgotPassword', 'POST'] as const
}

export function getPostUsersForgotPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Users.ForgotPassword.post>[0]
      options?: Parameters<typeof client.Users.ForgotPassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.ForgotPassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersForgotPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Users.ForgotPassword.post>[0]
            options?: Parameters<typeof client.Users.ForgotPassword.post>[1]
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
    const mutationDefaults = getPostUsersForgotPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersForgotPasswordPinMutationKey() {
  return ['Users', '/Users/ForgotPassword/Pin', 'POST'] as const
}

export function getPostUsersForgotPasswordPinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Users.ForgotPassword.Pin.post>[0]
      options?: Parameters<typeof client.Users.ForgotPassword.Pin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersForgotPasswordPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.ForgotPassword.Pin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersForgotPasswordPin<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Users.ForgotPassword.Pin.post>[0]
            options?: Parameters<typeof client.Users.ForgotPassword.Pin.post>[1]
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
    const mutationDefaults = getPostUsersForgotPasswordPinMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersMeQueryKey() {
  return ['Users', '/Users/Me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Me.get>>['error'], null>,
>(options?: Parameters<typeof client.Users.Me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Users.Me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.Me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersNewMutationKey() {
  return ['Users', '/Users/New', 'POST'] as const
}

export function getPostUsersNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.New.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Users.New.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Users.New.post>[0]
      options?: Parameters<typeof client.Users.New.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.New.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersNew<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.New.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Users.New.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Users.New.post>[0]
            options?: Parameters<typeof client.Users.New.post>[1]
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
    const mutationDefaults = getPostUsersNewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersPasswordMutationKey() {
  return ['Users', '/Users/Password', 'POST'] as const
}

export function getPostUsersPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Users.Password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Users.Password.post>[0]
      options?: Parameters<typeof client.Users.Password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users.Password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Users.Password.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Users.Password.post>[0]
            options?: Parameters<typeof client.Users.Password.post>[1]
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
    const mutationDefaults = getPostUsersPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersPublicQueryKey() {
  return ['Users', '/Users/Public'] as const
}

export function getUsersPublicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Public.get>>['error'], null>,
>(options?: Parameters<typeof client.Users.Public.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersPublicQueryKey>
  >({
    queryKey: getUsersPublicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Users.Public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersPublic<
  TData = Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Public.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersPublicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.Public.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersPublicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getItemsItemIdIntrosQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Intros']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Intros', params, keyArgs] as const
}

export function getItemsItemIdIntrosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Intros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Intros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Intros']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['Intros']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdIntrosQueryKey>
  >({
    queryKey: getItemsItemIdIntrosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .Intros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdIntros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Intros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Intros']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Intros']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdIntrosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Intros']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsItemIdIntrosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getItemsItemIdLocalTrailersQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['LocalTrailers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/LocalTrailers', params, keyArgs] as const
}

export function getItemsItemIdLocalTrailersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['LocalTrailers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['LocalTrailers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['LocalTrailers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['LocalTrailers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdLocalTrailersQueryKey>
  >({
    queryKey: getItemsItemIdLocalTrailersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .LocalTrailers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdLocalTrailers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['LocalTrailers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['LocalTrailers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['LocalTrailers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdLocalTrailersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['LocalTrailers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdLocalTrailersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsItemIdSpecialFeaturesQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['SpecialFeatures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/SpecialFeatures', params, keyArgs] as const
}

export function getItemsItemIdSpecialFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['SpecialFeatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['SpecialFeatures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['SpecialFeatures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['SpecialFeatures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdSpecialFeaturesQueryKey>
  >({
    queryKey: getItemsItemIdSpecialFeaturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .SpecialFeatures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdSpecialFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['SpecialFeatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['SpecialFeatures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['SpecialFeatures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdSpecialFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['SpecialFeatures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdSpecialFeaturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getItemsLatestQueryKey(options?: Parameters<typeof client.Items.Latest.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Latest', keyArgs] as const
}

export function getItemsLatestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Latest.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.Latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.Latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsLatestQueryKey>
  >({
    queryKey: getItemsLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.Latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsLatest<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Latest.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getItemsRootQueryKey(options?: Parameters<typeof client.Items.Root.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Root', keyArgs] as const
}

export function getItemsRootQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Root.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Root.get>>['error'], null>,
>(options?: Parameters<typeof client.Items.Root.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Items.Root.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsRootQueryKey>
  >({
    queryKey: getItemsRootQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.Root.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsRoot<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Root.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Root.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Root.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsRootQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Root.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsRootQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserFavoriteItemsItemIdMutationKey() {
  return ['UserFavoriteItems', '/UserFavoriteItems/{itemId}', 'POST'] as const
}

export function getPostUserFavoriteItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserFavoriteItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.UserFavoriteItems>['post']>[0]
      options?: Parameters<ReturnType<typeof client.UserFavoriteItems>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserFavoriteItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserFavoriteItems(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserFavoriteItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserFavoriteItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.UserFavoriteItems>['post']>[0]
            options?: Parameters<ReturnType<typeof client.UserFavoriteItems>['post']>[1]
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
    const mutationDefaults = getPostUserFavoriteItemsItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserFavoriteItemsItemIdMutationKey() {
  return ['UserFavoriteItems', '/UserFavoriteItems/{itemId}', 'DELETE'] as const
}

export function getDeleteUserFavoriteItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserFavoriteItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.UserFavoriteItems>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.UserFavoriteItems>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFavoriteItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserFavoriteItems(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserFavoriteItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserFavoriteItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserFavoriteItems>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.UserFavoriteItems>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.UserFavoriteItems>['delete']>[1]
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
    const mutationDefaults = getDeleteUserFavoriteItemsItemIdMutationOptions<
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

export function getPostUserItemsItemIdRatingMutationKey() {
  return ['UserItems', '/UserItems/{itemId}/Rating', 'POST'] as const
}

export function getPostUserItemsItemIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.UserItems>['Rating']['post']>[0]
      options?: Parameters<ReturnType<typeof client.UserItems>['Rating']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserItemsItemIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserItems(params).Rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserItemsItemIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.UserItems>['Rating']['post']>[0]
            options?: Parameters<ReturnType<typeof client.UserItems>['Rating']['post']>[1]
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
    const mutationDefaults = getPostUserItemsItemIdRatingMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserItemsItemIdRatingMutationKey() {
  return ['UserItems', '/UserItems/{itemId}/Rating', 'DELETE'] as const
}

export function getDeleteUserItemsItemIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.UserItems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.UserItems>['Rating']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.UserItems>['Rating']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserItemsItemIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UserItems(params).Rating.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserItemsItemIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.UserItems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.UserItems>['Rating']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.UserItems>['Rating']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.UserItems>['Rating']['delete']>[1]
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
    const mutationDefaults = getDeleteUserItemsItemIdRatingMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserViewsQueryKey(options?: Parameters<typeof client.UserViews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['UserViews', '/UserViews', keyArgs] as const
}

export function getUserViewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.UserViews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserViews.get>>['error'], null>,
>(options?: Parameters<typeof client.UserViews.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.UserViews.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserViewsQueryKey>
  >({
    queryKey: getUserViewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.UserViews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserViews<
  TData = Extract<Awaited<ReturnType<typeof client.UserViews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserViews.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.UserViews.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserViewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserViews.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserViewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserViewsGroupingOptionsQueryKey(
  options?: Parameters<typeof client.UserViews.GroupingOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['UserViews', '/UserViews/GroupingOptions', keyArgs] as const
}

export function getUserViewsGroupingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.UserViews.GroupingOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserViews.GroupingOptions.get>>['error'], null>,
>(options?: Parameters<typeof client.UserViews.GroupingOptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.UserViews.GroupingOptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserViewsGroupingOptionsQueryKey>
  >({
    queryKey: getUserViewsGroupingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.UserViews.GroupingOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserViewsGroupingOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.UserViews.GroupingOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserViews.GroupingOptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.UserViews.GroupingOptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserViewsGroupingOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserViews.GroupingOptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserViewsGroupingOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>[0],
) {
  return [
    'Videos',
    '/Videos/{videoId}/{mediaSourceId}/Attachments/{index}',
    params,
    params2,
    params3,
  ] as const
}

export function getVideosVideoIdMediaSourceIdAttachmentsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey>
  >({
    queryKey: getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)(params2)
        .Attachments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosVideoIdMediaSourceIdAttachmentsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  params2: () => Parameters<ReturnType<typeof client.Videos>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdMediaSourceIdAttachmentsIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVideosItemIdAdditionalPartsQueryKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/AdditionalParts', params, keyArgs] as const
}

export function getVideosItemIdAdditionalPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdAdditionalPartsQueryKey>
  >({
    queryKey: getVideosItemIdAdditionalPartsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        .AdditionalParts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdAdditionalParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdAdditionalPartsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosItemIdAdditionalPartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVideosItemIdAlternateSourcesMutationKey() {
  return ['Videos', '/Videos/{itemId}/AlternateSources', 'DELETE'] as const
}

export function getDeleteVideosItemIdAlternateSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosItemIdAlternateSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Videos(params).AlternateSources.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosItemIdAlternateSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[1]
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
    const mutationDefaults = getDeleteVideosItemIdAlternateSourcesMutationOptions<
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

export function getVideosItemIdStreamQueryKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/stream', params, keyArgs] as const
}

export function getVideosItemIdStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdStreamQueryKey>
  >({
    queryKey: getVideosItemIdStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosItemIdStreamQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeadVideosItemIdStreamQueryKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/stream', params, keyArgs] as const
}

export function getHeadVideosItemIdStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadVideosItemIdStreamQueryKey>
  >({
    queryKey: getHeadVideosItemIdStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        .stream.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadVideosItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadVideosItemIdStreamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadVideosItemIdStreamQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVideosMergeVersionsMutationKey() {
  return ['Videos', '/Videos/MergeVersions', 'POST'] as const
}

export function getPostVideosMergeVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Videos.MergeVersions.post>[0]
      options: Parameters<typeof client.Videos.MergeVersions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosMergeVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Videos.MergeVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVideosMergeVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Videos.MergeVersions.post>[0]
            options: Parameters<typeof client.Videos.MergeVersions.post>[1]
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
    const mutationDefaults = getPostVideosMergeVersionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getYearsQueryKey(options?: Parameters<typeof client.Years.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Years', '/Years', keyArgs] as const
}

export function getYearsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Years.get>>['error'], null>,
>(options?: Parameters<typeof client.Years.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYearsQueryKey>
  >({
    queryKey: getYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Years.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createYears<
  TData = Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Years.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getYearsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Years.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getYearsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getYearsYearQueryKey(
  params: Parameters<typeof client.Years>[0],
  options?: Parameters<ReturnType<typeof client.Years>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Years', '/Years/{year}', params, keyArgs] as const
}

export function getYearsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Years>[0],
  options?: Parameters<ReturnType<typeof client.Years>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYearsYearQueryKey>
  >({
    queryKey: getYearsYearQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Years(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createYearsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Years>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getYearsYearQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Years>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getYearsYearQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
