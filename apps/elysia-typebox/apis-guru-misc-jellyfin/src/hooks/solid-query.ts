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

export function getBrandingKey() {
  return ['Branding'] as const
}

export function getChannelsKey() {
  return ['Channels'] as const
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

export function getDlnaKey() {
  return ['Dlna'] as const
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

export function getImagesKey() {
  return ['Images'] as const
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

export function getMoviesKey() {
  return ['Movies'] as const
}

export function getMusicGenresKey() {
  return ['MusicGenres'] as const
}

export function getNotificationsKey() {
  return ['Notifications'] as const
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

export function getAlbumsIdInstantMixQueryKey(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{id}/InstantMix', params, keyArgs] as const
}

export function getAlbumsIdInstantMixQueryOptions<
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
    ReturnType<typeof getAlbumsIdInstantMixQueryKey>
  >({
    queryKey: getAlbumsIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Albums(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlbumsIdInstantMix<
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
          ReturnType<typeof getAlbumsIdInstantMixQueryKey>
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
      ...getAlbumsIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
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

export function getArtistsIdInstantMixQueryKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{id}/InstantMix', params, keyArgs] as const
}

export function getArtistsIdInstantMixQueryOptions<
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
    ReturnType<typeof getArtistsIdInstantMixQueryKey>
  >({
    queryKey: getArtistsIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Artists(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArtistsIdInstantMix<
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
          ReturnType<typeof getArtistsIdInstantMixQueryKey>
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
      ...getArtistsIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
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

export function getAudioItemIdHlsSegmentIdStreamAacQueryKey(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
) {
  return ['Audio', '/Audio/{itemId}/hls/{segmentId}/stream.aac', params, params2] as const
}

export function getAudioItemIdHlsSegmentIdStreamAacQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdHlsSegmentIdStreamAacQueryKey>
  >({
    queryKey: getAudioItemIdHlsSegmentIdStreamAacQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .hls(params2)
        ['stream.aac'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdHlsSegmentIdStreamAac<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  params2: () => Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdHlsSegmentIdStreamAacQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAudioItemIdHlsSegmentIdStreamAacQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAudioItemIdHlsSegmentIdStreamMp3QueryKey(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
) {
  return ['Audio', '/Audio/{itemId}/hls/{segmentId}/stream.mp3', params, params2] as const
}

export function getAudioItemIdHlsSegmentIdStreamMp3QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdHlsSegmentIdStreamMp3QueryKey>
  >({
    queryKey: getAudioItemIdHlsSegmentIdStreamMp3QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        .hls(params2)
        ['stream.mp3'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdHlsSegmentIdStreamMp3<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  params2: () => Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdHlsSegmentIdStreamMp3QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAudioItemIdHlsSegmentIdStreamMp3QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAudioItemIdMainM3u8QueryKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/main.m3u8', params, keyArgs] as const
}

export function getAudioItemIdMainM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdMainM3u8QueryKey>
  >({
    queryKey: getAudioItemIdMainM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        ['main.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdMainM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdMainM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAudioItemIdMainM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAudioItemIdMasterM3u8QueryKey(
  params: Parameters<typeof client.Audio>[0],
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/master.m3u8', params, keyArgs] as const
}

export function getAudioItemIdMasterM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudioItemIdMasterM3u8QueryKey>
  >({
    queryKey: getAudioItemIdMasterM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        ['master.m3u8'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAudioItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudioItemIdMasterM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAudioItemIdMasterM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeadAudioItemIdMasterM3u8QueryKey(
  params: Parameters<typeof client.Audio>[0],
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/master.m3u8', params, keyArgs] as const
}

export function getHeadAudioItemIdMasterM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadAudioItemIdMasterM3u8QueryKey>
  >({
    queryKey: getHeadAudioItemIdMasterM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Audio(params)
        ['master.m3u8'].head({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadAudioItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Audio>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadAudioItemIdMasterM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHeadAudioItemIdMasterM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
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
      options: Parameters<typeof client.Devices.delete>[1]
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
            options: Parameters<typeof client.Devices.delete>[1]
          },
          TOnMutateResult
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

export function getDlnaProfileInfosQueryKey() {
  return ['Dlna', '/Dlna/ProfileInfos'] as const
}

export function getDlnaProfileInfosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>['error'], null>,
>(options?: Parameters<typeof client.Dlna.ProfileInfos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaProfileInfosQueryKey>
  >({
    queryKey: getDlnaProfileInfosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Dlna.ProfileInfos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaProfileInfos<
  TData = Extract<
    Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaProfileInfosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Dlna.ProfileInfos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDlnaProfileInfosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDlnaProfilesMutationKey() {
  return ['Dlna', '/Dlna/Profiles', 'POST'] as const
}

export function getPostDlnaProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Dlna.Profiles.post>[0]
      options?: Parameters<typeof client.Dlna.Profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDlnaProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Dlna.Profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDlnaProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Dlna.Profiles.post>[0]
            options?: Parameters<typeof client.Dlna.Profiles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDlnaProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDlnaProfilesDefaultQueryKey() {
  return ['Dlna', '/Dlna/Profiles/Default'] as const
}

export function getDlnaProfilesDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>['error'], null>,
>(options?: Parameters<typeof client.Dlna.Profiles.Default.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaProfilesDefaultQueryKey>
  >({
    queryKey: getDlnaProfilesDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Dlna.Profiles.Default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaProfilesDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaProfilesDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Dlna.Profiles.Default.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDlnaProfilesDefaultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDlnaProfilesProfileIdQueryKey(
  params: Parameters<typeof client.Dlna.Profiles>[0],
) {
  return ['Dlna', '/Dlna/Profiles/{profileId}', params] as const
}

export function getDlnaProfilesProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna.Profiles>[0],
  options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaProfilesProfileIdQueryKey>
  >({
    queryKey: getDlnaProfilesProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Dlna.Profiles(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaProfilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna.Profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaProfilesProfileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaProfilesProfileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDlnaProfilesProfileIdMutationKey() {
  return ['Dlna', '/Dlna/Profiles/{profileId}', 'POST'] as const
}

export function getPostDlnaProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Dlna.Profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDlnaProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Dlna.Profiles(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Dlna.Profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDlnaProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDlnaProfilesProfileIdMutationKey() {
  return ['Dlna', '/Dlna/Profiles/{profileId}', 'DELETE'] as const
}

export function getDeleteDlnaProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Dlna.Profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDlnaProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Dlna.Profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Dlna.Profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDlnaProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDlnaIconsFileNameQueryKey(params: Parameters<typeof client.Dlna.icons>[0]) {
  return ['Dlna', '/Dlna/icons/{fileName}', params] as const
}

export function getDlnaIconsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Dlna.icons>[0],
  options?: Parameters<ReturnType<typeof client.Dlna.icons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaIconsFileNameQueryKey>
  >({
    queryKey: getDlnaIconsFileNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Dlna.icons(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaIconsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Dlna.icons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaIconsFileNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna.icons>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDlnaIconsFileNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDlnaServerIdConnectionManagerQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager', params] as const
}

export function getDlnaServerIdConnectionManagerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdConnectionManagerQueryKey>
  >({
    queryKey: getDlnaServerIdConnectionManagerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .ConnectionManager.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdConnectionManager<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdConnectionManagerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdConnectionManagerQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdConnectionManagerConnectionManagerQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/ConnectionManager', params] as const
}

export function getDlnaServerIdConnectionManagerConnectionManagerQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdConnectionManagerConnectionManagerQueryKey>
  >({
    queryKey: getDlnaServerIdConnectionManagerConnectionManagerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .ConnectionManager.ConnectionManager.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdConnectionManagerConnectionManager<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdConnectionManagerConnectionManagerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdConnectionManagerConnectionManagerQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml', params] as const
}

export function getDlnaServerIdConnectionManagerConnectionManagerXmlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey>
  >({
    queryKey: getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .ConnectionManager['ConnectionManager.xml'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdConnectionManagerConnectionManagerXml<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdConnectionManagerConnectionManagerXmlQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostDlnaServerIdConnectionManagerControlMutationKey() {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/Control', 'POST'] as const
}

export function getPostDlnaServerIdConnectionManagerControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Dlna>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDlnaServerIdConnectionManagerControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Dlna(params)
        .ConnectionManager.Control.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDlnaServerIdConnectionManagerControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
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
    const mutationDefaults = getPostDlnaServerIdConnectionManagerControlMutationOptions<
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

export function getDlnaServerIdContentDirectoryQueryKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory', params] as const
}

export function getDlnaServerIdContentDirectoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdContentDirectoryQueryKey>
  >({
    queryKey: getDlnaServerIdContentDirectoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .ContentDirectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdContentDirectory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdContentDirectoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdContentDirectoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdContentDirectoryContentDirectoryQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/ContentDirectory', params] as const
}

export function getDlnaServerIdContentDirectoryContentDirectoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdContentDirectoryContentDirectoryQueryKey>
  >({
    queryKey: getDlnaServerIdContentDirectoryContentDirectoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .ContentDirectory.ContentDirectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdContentDirectoryContentDirectory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdContentDirectoryContentDirectoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdContentDirectoryContentDirectoryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml', params] as const
}

export function getDlnaServerIdContentDirectoryContentDirectoryXmlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey>
  >({
    queryKey: getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .ContentDirectory['ContentDirectory.xml'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdContentDirectoryContentDirectoryXml<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdContentDirectoryContentDirectoryXmlQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostDlnaServerIdContentDirectoryControlMutationKey() {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/Control', 'POST'] as const
}

export function getPostDlnaServerIdContentDirectoryControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Dlna>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDlnaServerIdContentDirectoryControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Dlna(params).ContentDirectory.Control.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDlnaServerIdContentDirectoryControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']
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
    const mutationDefaults = getPostDlnaServerIdContentDirectoryControlMutationOptions<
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

export function getDlnaServerIdMediaReceiverRegistrarQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar', params] as const
}

export function getDlnaServerIdMediaReceiverRegistrarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarQueryKey>
  >({
    queryKey: getDlnaServerIdMediaReceiverRegistrarQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .MediaReceiverRegistrar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdMediaReceiverRegistrar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdMediaReceiverRegistrarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDlnaServerIdMediaReceiverRegistrarControlMutationKey() {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar/Control', 'POST'] as const
}

export function getPostDlnaServerIdMediaReceiverRegistrarControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Dlna>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDlnaServerIdMediaReceiverRegistrarControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Dlna(params)
        .MediaReceiverRegistrar.Control.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDlnaServerIdMediaReceiverRegistrarControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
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
    const mutationDefaults = getPostDlnaServerIdMediaReceiverRegistrarControlMutationOptions<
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

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar', params] as const
}

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<
    ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey>
  >({
    queryKey: getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .MediaReceiverRegistrar.MediaReceiverRegistrar.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.Dlna
                >['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return [
    'Dlna',
    '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    params,
  ] as const
}

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.Dlna
        >['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.Dlna
        >['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<
    ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.Dlna
          >['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey>
  >({
    queryKey: getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .MediaReceiverRegistrar['MediaReceiverRegistrar.xml'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.Dlna
        >['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.Dlna
        >['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.Dlna
                >['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdDescriptionQueryKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/description', params] as const
}

export function getDlnaServerIdDescriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<ReturnType<typeof client.Dlna>['description']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdDescriptionQueryKey>
  >({
    queryKey: getDlnaServerIdDescriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .description.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdDescription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdDescriptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['description']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdDescriptionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdDescriptionXmlQueryKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/description.xml', params] as const
}

export function getDlnaServerIdDescriptionXmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: Parameters<ReturnType<typeof client.Dlna>['description.xml']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdDescriptionXmlQueryKey>
  >({
    queryKey: getDlnaServerIdDescriptionXmlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        ['description.xml'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdDescriptionXml<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdDescriptionXmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['description.xml']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdDescriptionXmlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDlnaServerIdIconsFileNameQueryKey(
  params: Parameters<typeof client.Dlna>[0],
  params2: Parameters<ReturnType<typeof client.Dlna>['icons']>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/icons/{fileName}', params, params2] as const
}

export function getDlnaServerIdIconsFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  params2: Parameters<ReturnType<typeof client.Dlna>['icons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDlnaServerIdIconsFileNameQueryKey>
  >({
    queryKey: getDlnaServerIdIconsFileNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Dlna(params)
        .icons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDlnaServerIdIconsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Dlna>[0],
  params2: () => Parameters<ReturnType<typeof client.Dlna>['icons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDlnaServerIdIconsFileNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDlnaServerIdIconsFileNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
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

export function getEnvironmentNetworkSharesQueryKey() {
  return ['Environment', '/Environment/NetworkShares'] as const
}

export function getEnvironmentNetworkSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>['error'], null>,
>(options?: Parameters<typeof client.Environment.NetworkShares.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentNetworkSharesQueryKey>
  >({
    queryKey: getEnvironmentNetworkSharesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Environment.NetworkShares.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentNetworkShares<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentNetworkSharesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Environment.NetworkShares.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentNetworkSharesQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getImagesGeneralQueryKey() {
  return ['Images', '/Images/General'] as const
}

export function getImagesGeneralQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.General.get>>['error'], null>,
>(options?: Parameters<typeof client.Images.General.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesGeneralQueryKey>
  >({
    queryKey: getImagesGeneralQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.General.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesGeneral<
  TData = Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.General.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesGeneralQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Images.General.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesGeneralQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getImagesGeneralNameTypeQueryKey(
  params: Parameters<typeof client.Images.General>[0],
  params2: Parameters<ReturnType<typeof client.Images.General>>[0],
) {
  return ['Images', '/Images/General/{name}/{type}', params, params2] as const
}

export function getImagesGeneralNameTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.General>[0],
  params2: Parameters<ReturnType<typeof client.Images.General>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Images.General>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesGeneralNameTypeQueryKey>
  >({
    queryKey: getImagesGeneralNameTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.General(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesGeneralNameType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Images.General>[0],
  params2: () => Parameters<ReturnType<typeof client.Images.General>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesGeneralNameTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.General>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesGeneralNameTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesMediaInfoQueryKey() {
  return ['Images', '/Images/MediaInfo'] as const
}

export function getImagesMediaInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.Images.MediaInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesMediaInfoQueryKey>
  >({
    queryKey: getImagesMediaInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.MediaInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesMediaInfo<
  TData = Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesMediaInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Images.MediaInfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesMediaInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getImagesMediaInfoThemeNameQueryKey(
  params: Parameters<typeof client.Images.MediaInfo>[0],
  params2: Parameters<ReturnType<typeof client.Images.MediaInfo>>[0],
) {
  return ['Images', '/Images/MediaInfo/{theme}/{name}', params, params2] as const
}

export function getImagesMediaInfoThemeNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.MediaInfo>[0],
  params2: Parameters<ReturnType<typeof client.Images.MediaInfo>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesMediaInfoThemeNameQueryKey>
  >({
    queryKey: getImagesMediaInfoThemeNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.MediaInfo(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesMediaInfoThemeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Images.MediaInfo>[0],
  params2: () => Parameters<ReturnType<typeof client.Images.MediaInfo>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesMediaInfoThemeNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesMediaInfoThemeNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesRatingsQueryKey() {
  return ['Images', '/Images/Ratings'] as const
}

export function getImagesRatingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Ratings.get>>['error'], null>,
>(options?: Parameters<typeof client.Images.Ratings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesRatingsQueryKey>
  >({
    queryKey: getImagesRatingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.Ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesRatings<
  TData = Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Ratings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Images.Ratings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesRatingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getImagesRatingsThemeNameQueryKey(
  params: Parameters<typeof client.Images.Ratings>[0],
  params2: Parameters<ReturnType<typeof client.Images.Ratings>>[0],
) {
  return ['Images', '/Images/Ratings/{theme}/{name}', params, params2] as const
}

export function getImagesRatingsThemeNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Ratings>[0],
  params2: Parameters<ReturnType<typeof client.Images.Ratings>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesRatingsThemeNameQueryKey>
  >({
    queryKey: getImagesRatingsThemeNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.Ratings(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesRatingsThemeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Images.Ratings>[0],
  params2: () => Parameters<ReturnType<typeof client.Images.Ratings>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesRatingsThemeNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesRatingsThemeNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getImagesRemoteQueryKey(options: Parameters<typeof client.Images.Remote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/Remote', keyArgs] as const
}

export function getImagesRemoteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Remote.get>>['error'], null>,
>(options: Parameters<typeof client.Images.Remote.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesRemoteQueryKey>
  >({
    queryKey: getImagesRemoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.Remote.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImagesRemote<
  TData = Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Remote.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesRemoteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Images.Remote.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getImagesRemoteQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getItemsRemoteSearchImageQueryKey(
  options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/RemoteSearch/Image', keyArgs] as const
}

export function getItemsRemoteSearchImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>['error'], null>,
>(options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsRemoteSearchImageQueryKey>
  >({
    queryKey: getItemsRemoteSearchImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Items.RemoteSearch.Image.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItemsRemoteSearchImage<
  TData = Extract<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsRemoteSearchImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getItemsRemoteSearchImageQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getItemsIdInstantMixQueryKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{id}/InstantMix', params, keyArgs] as const
}

export function getItemsIdInstantMixQueryOptions<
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
    ReturnType<typeof getItemsIdInstantMixQueryKey>
  >({
    queryKey: getItemsIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsIdInstantMix<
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
          ReturnType<typeof getItemsIdInstantMixQueryKey>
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
    return { ...getItemsIdInstantMixQueryOptions<TData, TError>(params(), clientOptions), ...query }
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

export function getItemsItemIdCriticReviewsQueryKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/CriticReviews', params] as const
}

export function getItemsItemIdCriticReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['CriticReviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdCriticReviewsQueryKey>
  >({
    queryKey: getItemsItemIdCriticReviewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Items(params)
        .CriticReviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createItemsItemIdCriticReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getItemsItemIdCriticReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['CriticReviews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemsItemIdCriticReviewsQueryOptions<TData, TError>(params(), clientOptions),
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
      body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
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
            body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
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
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
      >[0]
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
            body?: Parameters<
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
      options?: Parameters<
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
            options?: Parameters<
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

export function getItemsItemIdPlaybackInfoQueryKey(
  params: Parameters<typeof client.Items>[0],
  options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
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
  options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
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
        .PlaybackInfo.get({ ...options, fetch: { ...options.fetch, signal } })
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
  options: () => {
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
    options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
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

export function getLibraryRefreshQueryKey() {
  return ['Library', '/Library/Refresh'] as const
}

export function getLibraryRefreshQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.get>>['error'], null>,
>(options?: Parameters<typeof client.Library.Refresh.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLibraryRefreshQueryKey>
  >({
    queryKey: getLibraryRefreshQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Library.Refresh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibraryRefresh<
  TData = Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLibraryRefreshQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.Refresh.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibraryRefreshQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getLiveTvRecordingsGroupsQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Groups', keyArgs] as const
}

export function getLiveTvRecordingsGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvRecordingsGroupsQueryKey>
  >({
    queryKey: getLiveTvRecordingsGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Recordings.Groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvRecordingsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvRecordingsGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvRecordingsGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLiveTvRecordingsGroupsGroupIdQueryKey(
  params: Parameters<typeof client.LiveTv.Recordings.Groups>[0],
) {
  return ['LiveTv', '/LiveTv/Recordings/Groups/{groupId}', params] as const
}

export function getLiveTvRecordingsGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings.Groups>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvRecordingsGroupsGroupIdQueryKey>
  >({
    queryKey: getLiveTvRecordingsGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Recordings.Groups(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvRecordingsGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.LiveTv.Recordings.Groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvRecordingsGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveTvRecordingsGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLiveTvRecordingsSeriesQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Series', keyArgs] as const
}

export function getLiveTvRecordingsSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>['error'], null>,
>(options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveTvRecordingsSeriesQueryKey>
  >({
    queryKey: getLiveTvRecordingsSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LiveTv.Recordings.Series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveTvRecordingsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiveTvRecordingsSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveTvRecordingsSeriesQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getMusicGenresQueryKey(options?: Parameters<typeof client.MusicGenres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres', keyArgs] as const
}

export function getMusicGenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.get>>['error'], null>,
>(options?: Parameters<typeof client.MusicGenres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMusicGenresQueryKey>
  >({
    queryKey: getMusicGenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.MusicGenres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenres<
  TData = Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMusicGenresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.MusicGenres.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMusicGenresQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getMusicGenresIdInstantMixQueryKey(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{id}/InstantMix', params, keyArgs] as const
}

export function getMusicGenresIdInstantMixQueryOptions<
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
    ReturnType<typeof getMusicGenresIdInstantMixQueryKey>
  >({
    queryKey: getMusicGenresIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .MusicGenres(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMusicGenresIdInstantMix<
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
          ReturnType<typeof getMusicGenresIdInstantMixQueryKey>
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
      ...getMusicGenresIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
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

export function getPostNotificationsAdminMutationKey() {
  return ['Notifications', '/Notifications/Admin', 'POST'] as const
}

export function getPostNotificationsAdminMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Notifications.Admin.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.Notifications.Admin.post>[0]
      options?: Parameters<typeof client.Notifications.Admin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Notifications.Admin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Admin.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Notifications.Admin.post>[0]
            options?: Parameters<typeof client.Notifications.Admin.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsAdminMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationsServicesQueryKey() {
  return ['Notifications', '/Notifications/Services'] as const
}

export function getNotificationsServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Notifications.Services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Services.get>>['error'], null>,
>(options?: Parameters<typeof client.Notifications.Services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Notifications.Services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsServicesQueryKey>
  >({
    queryKey: getNotificationsServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Notifications.Services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.Notifications.Services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Notifications.Services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationsTypesQueryKey() {
  return ['Notifications', '/Notifications/Types'] as const
}

export function getNotificationsTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Notifications.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Types.get>>['error'], null>,
>(options?: Parameters<typeof client.Notifications.Types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Notifications.Types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsTypesQueryKey>
  >({
    queryKey: getNotificationsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Notifications.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Notifications.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Notifications.Types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationsUserIdQueryKey(params: Parameters<typeof client.Notifications>[0]) {
  return ['Notifications', '/Notifications/{userId}', params] as const
}

export function getNotificationsUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: Parameters<ReturnType<typeof client.Notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsUserIdQueryKey>
  >({
    queryKey: getNotificationsUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Notifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNotificationsUserIdReadMutationKey() {
  return ['Notifications', '/Notifications/{userId}/Read', 'POST'] as const
}

export function getPostNotificationsUserIdReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsUserIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Notifications(params).Read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsUserIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsUserIdReadMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationsUserIdSummaryQueryKey(
  params: Parameters<typeof client.Notifications>[0],
) {
  return ['Notifications', '/Notifications/{userId}/Summary', params] as const
}

export function getNotificationsUserIdSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: Parameters<ReturnType<typeof client.Notifications>['Summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsUserIdSummaryQueryKey>
  >({
    queryKey: getNotificationsUserIdSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Notifications(params)
        .Summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsUserIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsUserIdSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Notifications>['Summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationsUserIdSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostNotificationsUserIdUnreadMutationKey() {
  return ['Notifications', '/Notifications/{userId}/Unread', 'POST'] as const
}

export function getPostNotificationsUserIdUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsUserIdUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Notifications(params).Unread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsUserIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsUserIdUnreadMutationOptions<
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

export function getPlaylistsIdInstantMixQueryKey(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{id}/InstantMix', params, keyArgs] as const
}

export function getPlaylistsIdInstantMixQueryOptions<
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
    ReturnType<typeof getPlaylistsIdInstantMixQueryKey>
  >({
    queryKey: getPlaylistsIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Playlists(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaylistsIdInstantMix<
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
          ReturnType<typeof getPlaylistsIdInstantMixQueryKey>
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
      ...getPlaylistsIdInstantMixQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlaylistsPlaylistIdItemsQueryKey(
  params: Parameters<typeof client.Playlists>[0],
  options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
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
  options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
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
        .Items.get({ ...options, fetch: { ...options.fetch, signal } })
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
  options: () => {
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
    options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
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

export function getPostPluginsSecurityInfoMutationKey() {
  return ['Plugins', '/Plugins/SecurityInfo', 'POST'] as const
}

export function getPostPluginsSecurityInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Plugins.SecurityInfo.post>[0]
      options?: Parameters<typeof client.Plugins.SecurityInfo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPluginsSecurityInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Plugins.SecurityInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPluginsSecurityInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.Plugins.SecurityInfo.post>[0]
            options?: Parameters<typeof client.Plugins.SecurityInfo.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPluginsSecurityInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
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

export function getProvidersSubtitlesSubtitlesIdQueryKey(
  params: Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
) {
  return ['Providers', '/Providers/Subtitles/Subtitles/{id}', params] as const
}

export function getProvidersSubtitlesSubtitlesIdQueryOptions<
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
    ReturnType<typeof getProvidersSubtitlesSubtitlesIdQueryKey>
  >({
    queryKey: getProvidersSubtitlesSubtitlesIdQueryKey(params),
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

export function createProvidersSubtitlesSubtitlesId<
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
          ReturnType<typeof getProvidersSubtitlesSubtitlesIdQueryKey>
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
      ...getProvidersSubtitlesSubtitlesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostQuickConnectActivateMutationKey() {
  return ['QuickConnect', '/QuickConnect/Activate', 'POST'] as const
}

export function getPostQuickConnectActivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.QuickConnect.Activate.post>[0]
      options?: Parameters<typeof client.QuickConnect.Activate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QuickConnect.Activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuickConnectActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.QuickConnect.Activate.post>[0]
            options?: Parameters<typeof client.QuickConnect.Activate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuickConnectActivateMutationOptions<TError, TOnMutateResult>()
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

export function getPostQuickConnectAvailableMutationKey() {
  return ['QuickConnect', '/QuickConnect/Available', 'POST'] as const
}

export function getPostQuickConnectAvailableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Available.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.QuickConnect.Available.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.QuickConnect.Available.post>[0]
      options?: Parameters<typeof client.QuickConnect.Available.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectAvailableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QuickConnect.Available.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuickConnectAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Available.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Available.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.QuickConnect.Available.post>[0]
            options?: Parameters<typeof client.QuickConnect.Available.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuickConnectAvailableMutationOptions<TError, TOnMutateResult>()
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

export function getPostQuickConnectDeauthorizeMutationKey() {
  return ['QuickConnect', '/QuickConnect/Deauthorize', 'POST'] as const
}

export function getPostQuickConnectDeauthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.QuickConnect.Deauthorize.post>[0]
      options?: Parameters<typeof client.QuickConnect.Deauthorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectDeauthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QuickConnect.Deauthorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuickConnectDeauthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.QuickConnect.Deauthorize.post>[0]
            options?: Parameters<typeof client.QuickConnect.Deauthorize.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuickConnectDeauthorizeMutationOptions<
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

export function getQuickConnectInitiateQueryKey() {
  return ['QuickConnect', '/QuickConnect/Initiate'] as const
}

export function getQuickConnectInitiateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>['error'], null>,
>(options?: Parameters<typeof client.QuickConnect.Initiate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuickConnectInitiateQueryKey>
  >({
    queryKey: getQuickConnectInitiateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.QuickConnect.Initiate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuickConnectInitiate<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuickConnectInitiateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.QuickConnect.Initiate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuickConnectInitiateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQuickConnectStatusQueryKey() {
  return ['QuickConnect', '/QuickConnect/Status'] as const
}

export function getQuickConnectStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>['error'], null>,
>(options?: Parameters<typeof client.QuickConnect.Status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuickConnectStatusQueryKey>
  >({
    queryKey: getQuickConnectStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.QuickConnect.Status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuickConnectStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuickConnectStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.QuickConnect.Status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuickConnectStatusQueryOptions<TData, TError>(clientOptions), ...query }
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
      options?: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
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
            options?: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
          },
          TOnMutateResult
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
      body?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
      options: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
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
            body?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
            options: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
          },
          TOnMutateResult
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

export function getSongsIdInstantMixQueryKey(
  params: Parameters<typeof client.Songs>[0],
  options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Songs', '/Songs/{id}/InstantMix', params, keyArgs] as const
}

export function getSongsIdInstantMixQueryOptions<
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
    ReturnType<typeof getSongsIdInstantMixQueryKey>
  >({
    queryKey: getSongsIdInstantMixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Songs(params)
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSongsIdInstantMix<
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
          ReturnType<typeof getSongsIdInstantMixQueryKey>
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
    return { ...getSongsIdInstantMixQueryOptions<TData, TError>(params(), clientOptions), ...query }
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
      body?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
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
            body?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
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

export function getPostSystemMediaEncoderPathMutationKey() {
  return ['System', '/System/MediaEncoder/Path', 'POST'] as const
}

export function getPostSystemMediaEncoderPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.System.MediaEncoder.Path.post>[0]
      options?: Parameters<typeof client.System.MediaEncoder.Path.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemMediaEncoderPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.System.MediaEncoder.Path.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemMediaEncoderPath<
  TError = Exclude<Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.System.MediaEncoder.Path.post>[0]
            options?: Parameters<typeof client.System.MediaEncoder.Path.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSystemMediaEncoderPathMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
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

export function getSystemWakeOnLanInfoQueryKey() {
  return ['System', '/System/WakeOnLanInfo'] as const
}

export function getSystemWakeOnLanInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.System.WakeOnLanInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemWakeOnLanInfoQueryKey>
  >({
    queryKey: getSystemWakeOnLanInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.System.WakeOnLanInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemWakeOnLanInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemWakeOnLanInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.WakeOnLanInfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemWakeOnLanInfoQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getPostUsersUserIdMutationKey() {
  return ['Users', '/Users/{userId}', 'POST'] as const
}

export function getPostUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Users>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Users>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Users>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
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

export function getPostUsersUserIdAuthenticateMutationKey() {
  return ['Users', '/Users/{userId}/Authenticate', 'POST'] as const
}

export function getPostUsersUserIdAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[0]
      options: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[0]
            options: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdAuthenticateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUserIdConfigurationMutationKey() {
  return ['Users', '/Users/{userId}/Configuration', 'POST'] as const
}

export function getPostUsersUserIdConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdConfigurationMutationOptions<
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

export function getPostUsersUserIdEasyPasswordMutationKey() {
  return ['Users', '/Users/{userId}/EasyPassword', 'POST'] as const
}

export function getPostUsersUserIdEasyPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdEasyPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).EasyPassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdEasyPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdEasyPasswordMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUserIdFavoriteItemsItemIdMutationKey() {
  return ['Users', '/Users/{userId}/FavoriteItems/{itemId}', 'POST'] as const
}

export function getPostUsersUserIdFavoriteItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdFavoriteItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).FavoriteItems(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdFavoriteItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']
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
    const mutationDefaults = getPostUsersUserIdFavoriteItemsItemIdMutationOptions<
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

export function getDeleteUsersUserIdFavoriteItemsItemIdMutationKey() {
  return ['Users', '/Users/{userId}/FavoriteItems/{itemId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdFavoriteItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdFavoriteItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Users(params)
        .FavoriteItems(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdFavoriteItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdFavoriteItemsItemIdMutationOptions<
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

export function getUsersUserIdGroupingOptionsQueryKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{userId}/GroupingOptions', params] as const
}

export function getUsersUserIdGroupingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['GroupingOptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdGroupingOptionsQueryKey>
  >({
    queryKey: getUsersUserIdGroupingOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .GroupingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdGroupingOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdGroupingOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['GroupingOptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdGroupingOptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdImagesImageTypeQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getUsersUserIdImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdImagesImageTypeQueryKey>
  >({
    queryKey: getUsersUserIdImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Images(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdImagesImageTypeMutationKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}', 'POST'] as const
}

export function getPostUsersUserIdImagesImageTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdImagesImageTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Images(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdImagesImageTypeMutationOptions<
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

export function getDeleteUsersUserIdImagesImageTypeMutationKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}', 'DELETE'] as const
}

export function getDeleteUsersUserIdImagesImageTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdImagesImageTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Images(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersUserIdImagesImageTypeMutationOptions<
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

export function getHeadUsersUserIdImagesImageTypeQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function getHeadUsersUserIdImagesImageTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadUsersUserIdImagesImageTypeQueryKey>
  >({
    queryKey: getHeadUsersUserIdImagesImageTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Images(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadUsersUserIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadUsersUserIdImagesImageTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadUsersUserIdImagesImageTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Users',
    '/Users/{userId}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersUserIdImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getUsersUserIdImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Images(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHeadUsersUserIdImagesImageTypeImageIndexQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Users',
    '/Users/{userId}/Images/{imageType}/{imageIndex}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHeadUsersUserIdImagesImageTypeImageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadUsersUserIdImagesImageTypeImageIndexQueryKey>
  >({
    queryKey: getHeadUsersUserIdImagesImageTypeImageIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Images(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadUsersUserIdImagesImageTypeImageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadUsersUserIdImagesImageTypeImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadUsersUserIdImagesImageTypeImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdImagesImageTypeIndexMutationKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}/{index}', 'POST'] as const
}

export function getPostUsersUserIdImagesImageTypeIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdImagesImageTypeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Users(params)
        .Images(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdImagesImageTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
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
    const mutationDefaults = getPostUsersUserIdImagesImageTypeIndexMutationOptions<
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

export function getDeleteUsersUserIdImagesImageTypeIndexMutationKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}/{index}', 'DELETE'] as const
}

export function getDeleteUsersUserIdImagesImageTypeIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdImagesImageTypeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Users(params)
        .Images(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdImagesImageTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdImagesImageTypeIndexMutationOptions<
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

export function getUsersUserIdItemsQueryKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items', params, keyArgs] as const
}

export function getUsersUserIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsQueryKey>
  >({
    queryKey: getUsersUserIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdItemsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdItemsLatestQueryKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items/Latest', params, keyArgs] as const
}

export function getUsersUserIdItemsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsLatestQueryKey>
  >({
    queryKey: getUsersUserIdItemsLatestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items.Latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsLatestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdItemsResumeQueryKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items/Resume', params, keyArgs] as const
}

export function getUsersUserIdItemsResumeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsResumeQueryKey>
  >({
    queryKey: getUsersUserIdItemsResumeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items.Resume.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsResume<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsResumeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsResumeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdItemsRootQueryKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{userId}/Items/Root', params] as const
}

export function getUsersUserIdItemsRootQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Root']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsRootQueryKey>
  >({
    queryKey: getUsersUserIdItemsRootQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items.Root.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsRootQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Root']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsRootQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdItemsItemIdQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}', params, params2] as const
}

export function getUsersUserIdItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsItemIdQueryKey>
  >({
    queryKey: getUsersUserIdItemsItemIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsItemIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdItemsItemIdIntrosQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}/Intros', params, params2] as const
}

export function getUsersUserIdItemsItemIdIntrosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsItemIdIntrosQueryKey>
  >({
    queryKey: getUsersUserIdItemsItemIdIntrosQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items(params2)
        .Intros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsItemIdIntros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsItemIdIntrosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsItemIdIntrosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdItemsItemIdLocalTrailersQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}/LocalTrailers', params, params2] as const
}

export function getUsersUserIdItemsItemIdLocalTrailersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsItemIdLocalTrailersQueryKey>
  >({
    queryKey: getUsersUserIdItemsItemIdLocalTrailersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items(params2)
        .LocalTrailers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsItemIdLocalTrailers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsItemIdLocalTrailersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsItemIdLocalTrailersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdItemsItemIdRatingMutationKey() {
  return ['Users', '/Users/{userId}/Items/{itemId}/Rating', 'POST'] as const
}

export function getPostUsersUserIdItemsItemIdRatingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdItemsItemIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Items(params2).Rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdItemsItemIdRating<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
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
    const mutationDefaults = getPostUsersUserIdItemsItemIdRatingMutationOptions<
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

export function getDeleteUsersUserIdItemsItemIdRatingMutationKey() {
  return ['Users', '/Users/{userId}/Items/{itemId}/Rating', 'DELETE'] as const
}

export function getDeleteUsersUserIdItemsItemIdRatingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdItemsItemIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Items(params2).Rating.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdItemsItemIdRating<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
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
    const mutationDefaults = getDeleteUsersUserIdItemsItemIdRatingMutationOptions<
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

export function getUsersUserIdItemsItemIdSpecialFeaturesQueryKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}/SpecialFeatures', params, params2] as const
}

export function getUsersUserIdItemsItemIdSpecialFeaturesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdItemsItemIdSpecialFeaturesQueryKey>
  >({
    queryKey: getUsersUserIdItemsItemIdSpecialFeaturesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Items(params2)
        .SpecialFeatures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdItemsItemIdSpecialFeatures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdItemsItemIdSpecialFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdItemsItemIdSpecialFeaturesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdPasswordMutationKey() {
  return ['Users', '/Users/{userId}/Password', 'POST'] as const
}

export function getPostUsersUserIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Users>['Password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Users>['Password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).Password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Users>['Password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['Password']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdPasswordMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUserIdPlayedItemsItemIdMutationKey() {
  return ['Users', '/Users/{userId}/PlayedItems/{itemId}', 'POST'] as const
}

export function getPostUsersUserIdPlayedItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPlayedItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).PlayedItems(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPlayedItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']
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
    const mutationDefaults = getPostUsersUserIdPlayedItemsItemIdMutationOptions<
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

export function getDeleteUsersUserIdPlayedItemsItemIdMutationKey() {
  return ['Users', '/Users/{userId}/PlayedItems/{itemId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdPlayedItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdPlayedItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).PlayedItems(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdPlayedItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdPlayedItemsItemIdMutationOptions<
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

export function getPostUsersUserIdPlayingItemsItemIdMutationKey() {
  return ['Users', '/Users/{userId}/PlayingItems/{itemId}', 'POST'] as const
}

export function getPostUsersUserIdPlayingItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPlayingItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).PlayingItems(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPlayingItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']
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
    const mutationDefaults = getPostUsersUserIdPlayingItemsItemIdMutationOptions<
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

export function getDeleteUsersUserIdPlayingItemsItemIdMutationKey() {
  return ['Users', '/Users/{userId}/PlayingItems/{itemId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdPlayingItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdPlayingItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Users(params).PlayingItems(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUserIdPlayingItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']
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
    const mutationDefaults = getDeleteUsersUserIdPlayingItemsItemIdMutationOptions<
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

export function getPostUsersUserIdPlayingItemsItemIdProgressMutationKey() {
  return ['Users', '/Users/{userId}/PlayingItems/{itemId}/Progress', 'POST'] as const
}

export function getPostUsersUserIdPlayingItemsItemIdProgressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPlayingItemsItemIdProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Users(params)
        .PlayingItems(params2)
        .Progress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPlayingItemsItemIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Users>[0],
  params2: () => Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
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
    const mutationDefaults = getPostUsersUserIdPlayingItemsItemIdProgressMutationOptions<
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

export function getUsersUserIdSuggestionsQueryKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Suggestions', params, keyArgs] as const
}

export function getUsersUserIdSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdSuggestionsQueryKey>
  >({
    queryKey: getUsersUserIdSuggestionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Suggestions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdSuggestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdSuggestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdSuggestionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdViewsQueryKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Views', params, keyArgs] as const
}

export function getUsersUserIdViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdViewsQueryKey>
  >({
    queryKey: getUsersUserIdViewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Users(params)
        .Views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdViewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdViewsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteVideosActiveEncodingsMutationKey() {
  return ['Videos', '/Videos/ActiveEncodings', 'DELETE'] as const
}

export function getDeleteVideosActiveEncodingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Videos.ActiveEncodings.delete>[0]
      options?: Parameters<typeof client.Videos.ActiveEncodings.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosActiveEncodingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Videos.ActiveEncodings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVideosActiveEncodings<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.Videos.ActiveEncodings.delete>[0]
            options?: Parameters<typeof client.Videos.ActiveEncodings.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVideosActiveEncodingsMutationOptions<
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

export function getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['hls']>[0],
) {
  return ['Videos', '/Videos/{itemId}/hls/{playlistId}/stream.m3u8', params, params2] as const
}

export function getVideosItemIdHlsPlaylistIdStreamM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['hls']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey>
  >({
    queryKey: getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        .hls(params2)
        ['stream.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdHlsPlaylistIdStreamM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  params2: () => Parameters<ReturnType<typeof client.Videos>['hls']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosItemIdHlsPlaylistIdStreamM3u8QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVideosItemIdLiveM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/live.m3u8', params, keyArgs] as const
}

export function getVideosItemIdLiveM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdLiveM3u8QueryKey>
  >({
    queryKey: getVideosItemIdLiveM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        ['live.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdLiveM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdLiveM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosItemIdLiveM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVideosItemIdMainM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/main.m3u8', params, keyArgs] as const
}

export function getVideosItemIdMainM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdMainM3u8QueryKey>
  >({
    queryKey: getVideosItemIdMainM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        ['main.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdMainM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdMainM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosItemIdMainM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVideosItemIdMasterM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/master.m3u8', params, keyArgs] as const
}

export function getVideosItemIdMasterM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosItemIdMasterM3u8QueryKey>
  >({
    queryKey: getVideosItemIdMasterM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        ['master.m3u8'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVideosItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVideosItemIdMasterM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVideosItemIdMasterM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHeadVideosItemIdMasterM3u8QueryKey(
  params: Parameters<typeof client.Videos>[0],
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/master.m3u8', params, keyArgs] as const
}

export function getHeadVideosItemIdMasterM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadVideosItemIdMasterM3u8QueryKey>
  >({
    queryKey: getHeadVideosItemIdMasterM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Videos(params)
        ['master.m3u8'].head({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadVideosItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Videos>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadVideosItemIdMasterM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHeadVideosItemIdMasterM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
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
