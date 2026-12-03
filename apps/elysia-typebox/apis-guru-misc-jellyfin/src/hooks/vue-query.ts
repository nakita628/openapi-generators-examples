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
  params: MaybeRefOrGetter<Parameters<typeof client.Albums>[0]>,
  options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{id}/InstantMix', toValue(params), keyArgs] as const
}

export function getAlbumsIdInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Albums>[0]>,
  options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getAlbumsIdInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Albums(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlbumsIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Albums>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlbumsIdInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlbumsIdInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Albums(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAlbumsItemIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Albums>[0]>,
  options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{itemId}/Similar', toValue(params), keyArgs] as const
}

export function getAlbumsItemIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Albums>[0]>,
  options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getAlbumsItemIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Albums(toValue(params))
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlbumsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Albums>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlbumsItemIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlbumsItemIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Albums(toValue(params))
          .Similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArtistsQueryKey(options?: Parameters<typeof client.Artists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists', keyArgs] as const
}

export function getArtistsQueryOptions(options?: Parameters<typeof client.Artists.get>[0]) {
  return {
    queryKey: getArtistsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Artists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArtists<
  TData = Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
          ReturnType<typeof getArtistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Artists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArtistsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Artists.get({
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

export function getArtistsAlbumArtistsQueryKey(
  options?: Parameters<typeof client.Artists.AlbumArtists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/AlbumArtists', keyArgs] as const
}

export function getArtistsAlbumArtistsQueryOptions(
  options?: Parameters<typeof client.Artists.AlbumArtists.get>[0],
) {
  return {
    queryKey: getArtistsAlbumArtistsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Artists.AlbumArtists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArtistsAlbumArtists<
  TData = Extract<
    Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArtistsAlbumArtistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Artists.AlbumArtists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArtistsAlbumArtistsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Artists.AlbumArtists.get({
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

export function getArtistsIdInstantMixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{id}/InstantMix', toValue(params), keyArgs] as const
}

export function getArtistsIdInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getArtistsIdInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Artists(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArtistsIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArtistsIdInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArtistsIdInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Artists(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArtistsItemIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{itemId}/Similar', toValue(params), keyArgs] as const
}

export function getArtistsItemIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getArtistsItemIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Artists(toValue(params))
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArtistsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArtistsItemIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArtistsItemIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Artists(toValue(params))
          .Similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArtistsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: Parameters<ReturnType<typeof client.Artists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{name}', toValue(params), keyArgs] as const
}

export function getArtistsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: Parameters<ReturnType<typeof client.Artists>['get']>[0],
) {
  return {
    queryKey: computed(() => getArtistsNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Artists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArtistsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArtistsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Artists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArtistsNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Artists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArtistsNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Artists>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Artists',
    '/Artists/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getArtistsNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Artists>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getArtistsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Artists(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArtistsNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Artists>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getArtistsNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getArtistsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Artists(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadArtistsNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Artists>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Artists',
    '/Artists/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadArtistsNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Artists>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadArtistsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Artists(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadArtistsNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Artists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Artists>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Artists>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadArtistsNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadArtistsNameImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Artists(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudioItemIdHlsSegmentIdStreamAacQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Audio>['hls']>[0]>,
) {
  return [
    'Audio',
    '/Audio/{itemId}/hls/{segmentId}/stream.aac',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAudioItemIdHlsSegmentIdStreamAacQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Audio>['hls']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>[0],
) {
  return {
    queryKey: computed(() => getAudioItemIdHlsSegmentIdStreamAacQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        .hls(toValue(params2))
        ['stream.aac'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudioItemIdHlsSegmentIdStreamAac<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Audio>['hls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAudioItemIdHlsSegmentIdStreamAacQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudioItemIdHlsSegmentIdStreamAacQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          .hls(toValue(params2))
          ['stream.aac'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudioItemIdHlsSegmentIdStreamMp3QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Audio>['hls']>[0]>,
) {
  return [
    'Audio',
    '/Audio/{itemId}/hls/{segmentId}/stream.mp3',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAudioItemIdHlsSegmentIdStreamMp3QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Audio>['hls']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>[0],
) {
  return {
    queryKey: computed(() => getAudioItemIdHlsSegmentIdStreamMp3QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        .hls(toValue(params2))
        ['stream.mp3'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudioItemIdHlsSegmentIdStreamMp3<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Audio>['hls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAudioItemIdHlsSegmentIdStreamMp3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudioItemIdHlsSegmentIdStreamMp3QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          .hls(toValue(params2))
          ['stream.mp3'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudioItemIdMainM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/main.m3u8', toValue(params), keyArgs] as const
}

export function getAudioItemIdMainM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0],
) {
  return {
    queryKey: computed(() => getAudioItemIdMainM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        ['main.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudioItemIdMainM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudioItemIdMainM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudioItemIdMainM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          ['main.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudioItemIdMasterM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/master.m3u8', toValue(params), keyArgs] as const
}

export function getAudioItemIdMasterM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0],
) {
  return {
    queryKey: computed(() => getAudioItemIdMasterM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        ['master.m3u8'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudioItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudioItemIdMasterM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudioItemIdMasterM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          ['master.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadAudioItemIdMasterM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/master.m3u8', toValue(params), keyArgs] as const
}

export function getHeadAudioItemIdMasterM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadAudioItemIdMasterM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        ['master.m3u8'].head({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadAudioItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadAudioItemIdMasterM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadAudioItemIdMasterM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          ['master.m3u8'].head({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudioItemIdStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/stream', toValue(params), keyArgs] as const
}

export function getAudioItemIdStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0],
) {
  return {
    queryKey: computed(() => getAudioItemIdStreamQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudioItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudioItemIdStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudioItemIdStreamQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          .stream.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadAudioItemIdStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/stream', toValue(params), keyArgs] as const
}

export function getHeadAudioItemIdStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadAudioItemIdStreamQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        .stream.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadAudioItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadAudioItemIdStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadAudioItemIdStreamQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          .stream.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAudioItemIdUniversalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/universal', toValue(params), keyArgs] as const
}

export function getAudioItemIdUniversalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0],
) {
  return {
    queryKey: computed(() => getAudioItemIdUniversalQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        .universal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudioItemIdUniversal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudioItemIdUniversalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudioItemIdUniversalQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          .universal.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadAudioItemIdUniversalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/universal', toValue(params), keyArgs] as const
}

export function getHeadAudioItemIdUniversalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadAudioItemIdUniversalQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Audio(toValue(params))
        .universal.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadAudioItemIdUniversal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Audio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadAudioItemIdUniversalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadAudioItemIdUniversalQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Audio(toValue(params))
          .universal.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthKeysQueryKey() {
  return ['Auth', '/Auth/Keys'] as const
}

export function getAuthKeysQueryOptions(options?: Parameters<typeof client.Auth.Keys.get>[0]) {
  return {
    queryKey: getAuthKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Auth.Keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthKeys<
  TData = Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Auth.Keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Auth.Keys.get({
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

export function usePostAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Auth.Keys.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Auth.Keys.post>[0]
            options: Parameters<typeof client.Auth.Keys.post>[1]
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
  const mutationDefaults = getPostAuthKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Auth.Keys>[0]>) {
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
      const { data, error } = await client.Auth.Keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Auth.Keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthKeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthPasswordResetProvidersQueryKey() {
  return ['Auth', '/Auth/PasswordResetProviders'] as const
}

export function getAuthPasswordResetProvidersQueryOptions(
  options?: Parameters<typeof client.Auth.PasswordResetProviders.get>[0],
) {
  return {
    queryKey: getAuthPasswordResetProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Auth.PasswordResetProviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthPasswordResetProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthPasswordResetProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Auth.PasswordResetProviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthPasswordResetProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Auth.PasswordResetProviders.get({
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

export function getAuthProvidersQueryKey() {
  return ['Auth', '/Auth/Providers'] as const
}

export function getAuthProvidersQueryOptions(
  options?: Parameters<typeof client.Auth.Providers.get>[0],
) {
  return {
    queryKey: getAuthProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Auth.Providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthProviders<
  TData = Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Auth.Providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Auth.Providers.get({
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

export function getBrandingConfigurationQueryKey() {
  return ['Branding', '/Branding/Configuration'] as const
}

export function getBrandingConfigurationQueryOptions(
  options?: Parameters<typeof client.Branding.Configuration.get>[0],
) {
  return {
    queryKey: getBrandingConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Branding.Configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrandingConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrandingConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Branding.Configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrandingConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Branding.Configuration.get({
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

export function getBrandingCssQueryKey() {
  return ['Branding', '/Branding/Css'] as const
}

export function getBrandingCssQueryOptions(
  options?: Parameters<typeof client.Branding.Css.get>[0],
) {
  return {
    queryKey: getBrandingCssQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Branding.Css.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrandingCss<
  TData = Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Css.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
          ReturnType<typeof getBrandingCssQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Branding.Css.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrandingCssQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Branding.Css.get({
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

export function getBrandingCssCssQueryKey() {
  return ['Branding', '/Branding/Css.css'] as const
}

export function getBrandingCssCssQueryOptions(
  options?: Parameters<(typeof client.Branding)['Css.css']['get']>[0],
) {
  return {
    queryKey: getBrandingCssCssQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Branding['Css.css'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrandingCssCss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrandingCssCssQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.Branding)['Css.css']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrandingCssCssQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Branding['Css.css'].get({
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

export function getChannelsQueryKey(options?: Parameters<typeof client.Channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels', keyArgs] as const
}

export function getChannelsQueryOptions(options?: Parameters<typeof client.Channels.get>[0]) {
  return {
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Channels.get({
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

export function getChannelsFeaturesQueryKey() {
  return ['Channels', '/Channels/Features'] as const
}

export function getChannelsFeaturesQueryOptions(
  options?: Parameters<typeof client.Channels.Features.get>[0],
) {
  return {
    queryKey: getChannelsFeaturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Channels.Features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsFeatures<
  TData = Extract<
    Awaited<ReturnType<typeof client.Channels.Features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Channels.Features.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Channels.Features.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Channels.Features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsFeaturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Channels.Features.get({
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

export function getChannelsItemsLatestQueryKey(
  options?: Parameters<typeof client.Channels.Items.Latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels/Items/Latest', keyArgs] as const
}

export function getChannelsItemsLatestQueryOptions(
  options?: Parameters<typeof client.Channels.Items.Latest.get>[0],
) {
  return {
    queryKey: getChannelsItemsLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Channels.Items.Latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsItemsLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsItemsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Channels.Items.Latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsItemsLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Channels.Items.Latest.get({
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

export function getChannelsChannelIdFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Channels>[0]>,
) {
  return ['Channels', '/Channels/{channelId}/Features', toValue(params)] as const
}

export function getChannelsChannelIdFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Channels>[0]>,
  options?: Parameters<ReturnType<typeof client.Channels>['Features']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsChannelIdFeaturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Channels(toValue(params))
        .Features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsChannelIdFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsChannelIdFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Channels>['Features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelsChannelIdFeaturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Channels(toValue(params))
          .Features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsChannelIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Channels>[0]>,
  options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels/{channelId}/Items', toValue(params), keyArgs] as const
}

export function getChannelsChannelIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Channels>[0]>,
  options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelsChannelIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Channels(toValue(params))
        .Items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsChannelIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsChannelIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelsChannelIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Channels(toValue(params))
          .Items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.Collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Collections.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Collections.post>[0]
            options?: Parameters<typeof client.Collections.post>[1]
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
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Collections>[0]>) {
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
      const { data, error } = await client.Collections(toValue(params)).Items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsCollectionIdItemsMutationOptions<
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

export function getDeleteCollectionsCollectionIdItemsMutationKey() {
  return ['Collections', '/Collections/{collectionId}/Items', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Collections>[0]>) {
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
      const { data, error } = await client.Collections(toValue(params)).Items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionIdItemsMutationOptions<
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

export function getDevicesQueryKey(options?: Parameters<typeof client.Devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices', keyArgs] as const
}

export function getDevicesQueryOptions(options?: Parameters<typeof client.Devices.get>[0]) {
  return {
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevices<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
          ReturnType<typeof getDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Devices.get({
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

export function useDeleteDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Devices.delete>[0]
            options: Parameters<typeof client.Devices.delete>[1]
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
  const mutationDefaults = getDeleteDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesInfoQueryKey(options: Parameters<typeof client.Devices.Info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices/Info', keyArgs] as const
}

export function getDevicesInfoQueryOptions(options: Parameters<typeof client.Devices.Info.get>[0]) {
  return {
    queryKey: getDevicesInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Devices.Info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevicesInfo<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
          ReturnType<typeof getDevicesInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Devices.Info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevicesInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Devices.Info.get({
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

export function getDevicesOptionsQueryKey(
  options: Parameters<typeof client.Devices.Options.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices/Options', keyArgs] as const
}

export function getDevicesOptionsQueryOptions(
  options: Parameters<typeof client.Devices.Options.get>[0],
) {
  return {
    queryKey: getDevicesOptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Devices.Options.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDevicesOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
          ReturnType<typeof getDevicesOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Devices.Options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDevicesOptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Devices.Options.get({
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

export function usePostDevicesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Devices.Options.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Devices.Options.post>[0]
            options: Parameters<typeof client.Devices.Options.post>[1]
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
  const mutationDefaults = getPostDevicesOptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDisplayPreferencesDisplayPreferencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.DisplayPreferences>[0]>,
  options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'DisplayPreferences',
    '/DisplayPreferences/{displayPreferencesId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDisplayPreferencesDisplayPreferencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.DisplayPreferences>[0]>,
  options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0],
) {
  return {
    queryKey: computed(() => getDisplayPreferencesDisplayPreferencesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .DisplayPreferences(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDisplayPreferencesDisplayPreferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.DisplayPreferences>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDisplayPreferencesDisplayPreferencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDisplayPreferencesDisplayPreferencesIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .DisplayPreferences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.DisplayPreferences>[0]>) {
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
      const { data, error } = await client.DisplayPreferences(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisplayPreferencesDisplayPreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.DisplayPreferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDisplayPreferencesDisplayPreferencesIdMutationOptions<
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

export function getDlnaProfileInfosQueryKey() {
  return ['Dlna', '/Dlna/ProfileInfos'] as const
}

export function getDlnaProfileInfosQueryOptions(
  options?: Parameters<typeof client.Dlna.ProfileInfos.get>[0],
) {
  return {
    queryKey: getDlnaProfileInfosQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Dlna.ProfileInfos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaProfileInfos<
  TData = Extract<
    Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaProfileInfosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Dlna.ProfileInfos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDlnaProfileInfosQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Dlna.ProfileInfos.get({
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

export function usePostDlnaProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Dlna.Profiles.post>[0]
            options?: Parameters<typeof client.Dlna.Profiles.post>[1]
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
  const mutationDefaults = getPostDlnaProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDlnaProfilesDefaultQueryKey() {
  return ['Dlna', '/Dlna/Profiles/Default'] as const
}

export function getDlnaProfilesDefaultQueryOptions(
  options?: Parameters<typeof client.Dlna.Profiles.Default.get>[0],
) {
  return {
    queryKey: getDlnaProfilesDefaultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Dlna.Profiles.Default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaProfilesDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaProfilesDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Dlna.Profiles.Default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDlnaProfilesDefaultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Dlna.Profiles.Default.get({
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

export function getDlnaProfilesProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>,
) {
  return ['Dlna', '/Dlna/Profiles/{profileId}', toValue(params)] as const
}

export function getDlnaProfilesProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaProfilesProfileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Dlna.Profiles(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaProfilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaProfilesProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaProfilesProfileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Dlna.Profiles(toValue(params)).get({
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

export function getPostDlnaProfilesProfileIdMutationKey() {
  return ['Dlna', '/Dlna/Profiles/{profileId}', 'POST'] as const
}

export function getPostDlnaProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>) {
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
      const { data, error } = await client.Dlna.Profiles(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDlnaProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDlnaProfilesProfileIdMutationKey() {
  return ['Dlna', '/Dlna/Profiles/{profileId}', 'DELETE'] as const
}

export function getDeleteDlnaProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>) {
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
      const { data, error } = await client.Dlna.Profiles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.Profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDlnaProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDlnaIconsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.icons>[0]>,
) {
  return ['Dlna', '/Dlna/icons/{fileName}', toValue(params)] as const
}

export function getDlnaIconsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.icons>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna.icons>['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaIconsFileNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Dlna.icons(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaIconsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna.icons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaIconsFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna.icons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaIconsFileNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Dlna.icons(toValue(params)).get({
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

export function getDlnaServerIdConnectionManagerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager', toValue(params)] as const
}

export function getDlnaServerIdConnectionManagerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdConnectionManagerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .ConnectionManager.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdConnectionManager<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdConnectionManagerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdConnectionManagerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .ConnectionManager.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDlnaServerIdConnectionManagerConnectionManagerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/ConnectionManager', toValue(params)] as const
}

export function getDlnaServerIdConnectionManagerConnectionManagerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdConnectionManagerConnectionManagerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .ConnectionManager.ConnectionManager.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdConnectionManagerConnectionManager<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdConnectionManagerConnectionManagerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdConnectionManagerConnectionManagerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .ConnectionManager.ConnectionManager.get({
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

export function getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return [
    'Dlna',
    '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml',
    toValue(params),
  ] as const
}

export function getDlnaServerIdConnectionManagerConnectionManagerXmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .ConnectionManager['ConnectionManager.xml'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdConnectionManagerConnectionManagerXml<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDlnaServerIdConnectionManagerConnectionManagerXmlQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .ConnectionManager['ConnectionManager.xml'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>) {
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
        .Dlna(toValue(params))
        .ConnectionManager.Control.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDlnaServerIdConnectionManagerControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDlnaServerIdConnectionManagerControlMutationOptions<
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

export function getDlnaServerIdContentDirectoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory', toValue(params)] as const
}

export function getDlnaServerIdContentDirectoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdContentDirectoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .ContentDirectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdContentDirectory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdContentDirectoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdContentDirectoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .ContentDirectory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDlnaServerIdContentDirectoryContentDirectoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/ContentDirectory', toValue(params)] as const
}

export function getDlnaServerIdContentDirectoryContentDirectoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdContentDirectoryContentDirectoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .ContentDirectory.ContentDirectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdContentDirectoryContentDirectory<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdContentDirectoryContentDirectoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdContentDirectoryContentDirectoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .ContentDirectory.ContentDirectory.get({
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

export function getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return [
    'Dlna',
    '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml',
    toValue(params),
  ] as const
}

export function getDlnaServerIdContentDirectoryContentDirectoryXmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<
    ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .ContentDirectory['ContentDirectory.xml'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdContentDirectoryContentDirectoryXml<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdContentDirectoryContentDirectoryXmlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .ContentDirectory['ContentDirectory.xml'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>) {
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
      const { data, error } = await client
        .Dlna(toValue(params))
        .ContentDirectory.Control.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDlnaServerIdContentDirectoryControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDlnaServerIdContentDirectoryControlMutationOptions<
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

export function getDlnaServerIdMediaReceiverRegistrarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar', toValue(params)] as const
}

export function getDlnaServerIdMediaReceiverRegistrarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdMediaReceiverRegistrarQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .MediaReceiverRegistrar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdMediaReceiverRegistrar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdMediaReceiverRegistrarQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .MediaReceiverRegistrar.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>) {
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
        .Dlna(toValue(params))
        .MediaReceiverRegistrar.Control.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDlnaServerIdMediaReceiverRegistrarControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDlnaServerIdMediaReceiverRegistrarControlMutationOptions<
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

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return [
    'Dlna',
    '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar',
    toValue(params),
  ] as const
}

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<
    ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .MediaReceiverRegistrar.MediaReceiverRegistrar.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .MediaReceiverRegistrar.MediaReceiverRegistrar.get({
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

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return [
    'Dlna',
    '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    toValue(params),
  ] as const
}

export function getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<
    ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .MediaReceiverRegistrar['MediaReceiverRegistrar.xml'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .MediaReceiverRegistrar['MediaReceiverRegistrar.xml'].get({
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

export function getDlnaServerIdDescriptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/description', toValue(params)] as const
}

export function getDlnaServerIdDescriptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna>['description']['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdDescriptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .description.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdDescription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdDescriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['description']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdDescriptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .description.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDlnaServerIdDescriptionXmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/description.xml', toValue(params)] as const
}

export function getDlnaServerIdDescriptionXmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: Parameters<ReturnType<typeof client.Dlna>['description.xml']['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdDescriptionXmlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        ['description.xml'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdDescriptionXml<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdDescriptionXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Dlna>['description.xml']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdDescriptionXmlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          ['description.xml'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDlnaServerIdIconsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Dlna>['icons']>[0]>,
) {
  return ['Dlna', '/Dlna/{serverId}/icons/{fileName}', toValue(params), toValue(params2)] as const
}

export function getDlnaServerIdIconsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Dlna>['icons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDlnaServerIdIconsFileNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Dlna(toValue(params))
        .icons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDlnaServerIdIconsFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Dlna>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Dlna>['icons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDlnaServerIdIconsFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDlnaServerIdIconsFileNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Dlna(toValue(params))
          .icons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnvironmentDefaultDirectoryBrowserQueryKey() {
  return ['Environment', '/Environment/DefaultDirectoryBrowser'] as const
}

export function getEnvironmentDefaultDirectoryBrowserQueryOptions(
  options?: Parameters<typeof client.Environment.DefaultDirectoryBrowser.get>[0],
) {
  return {
    queryKey: getEnvironmentDefaultDirectoryBrowserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Environment.DefaultDirectoryBrowser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentDefaultDirectoryBrowser<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentDefaultDirectoryBrowserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Environment.DefaultDirectoryBrowser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentDefaultDirectoryBrowserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Environment.DefaultDirectoryBrowser.get({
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

export function getEnvironmentDirectoryContentsQueryKey(
  options: Parameters<typeof client.Environment.DirectoryContents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Environment', '/Environment/DirectoryContents', keyArgs] as const
}

export function getEnvironmentDirectoryContentsQueryOptions(
  options: Parameters<typeof client.Environment.DirectoryContents.get>[0],
) {
  return {
    queryKey: getEnvironmentDirectoryContentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Environment.DirectoryContents.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentDirectoryContents<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentDirectoryContentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Environment.DirectoryContents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentDirectoryContentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Environment.DirectoryContents.get({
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

export function getEnvironmentDrivesQueryKey() {
  return ['Environment', '/Environment/Drives'] as const
}

export function getEnvironmentDrivesQueryOptions(
  options?: Parameters<typeof client.Environment.Drives.get>[0],
) {
  return {
    queryKey: getEnvironmentDrivesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Environment.Drives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentDrives<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.Drives.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.Drives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.Drives.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Environment.Drives.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentDrivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Environment.Drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentDrivesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Environment.Drives.get({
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

export function getEnvironmentNetworkSharesQueryKey() {
  return ['Environment', '/Environment/NetworkShares'] as const
}

export function getEnvironmentNetworkSharesQueryOptions(
  options?: Parameters<typeof client.Environment.NetworkShares.get>[0],
) {
  return {
    queryKey: getEnvironmentNetworkSharesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Environment.NetworkShares.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentNetworkShares<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentNetworkSharesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Environment.NetworkShares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentNetworkSharesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Environment.NetworkShares.get({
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

export function getEnvironmentParentPathQueryKey(
  options: Parameters<typeof client.Environment.ParentPath.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Environment', '/Environment/ParentPath', keyArgs] as const
}

export function getEnvironmentParentPathQueryOptions(
  options: Parameters<typeof client.Environment.ParentPath.get>[0],
) {
  return {
    queryKey: getEnvironmentParentPathQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Environment.ParentPath.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentParentPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentParentPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Environment.ParentPath.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentParentPathQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Environment.ParentPath.get({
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

export function usePostEnvironmentValidatePath<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvironmentValidatePathMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFallbackFontFontsQueryKey() {
  return ['FallbackFont', '/FallbackFont/Fonts'] as const
}

export function getFallbackFontFontsQueryOptions(
  options?: Parameters<typeof client.FallbackFont.Fonts.get>[0],
) {
  return {
    queryKey: getFallbackFontFontsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FallbackFont.Fonts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFallbackFontFonts<
  TData = Extract<
    Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFallbackFontFontsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FallbackFont.Fonts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFallbackFontFontsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FallbackFont.Fonts.get({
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

export function getFallbackFontFontsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.FallbackFont.Fonts>[0]>,
) {
  return ['FallbackFont', '/FallbackFont/Fonts/{name}', toValue(params)] as const
}

export function getFallbackFontFontsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.FallbackFont.Fonts>[0]>,
  options?: Parameters<ReturnType<typeof client.FallbackFont.Fonts>['get']>[0],
) {
  return {
    queryKey: computed(() => getFallbackFontFontsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FallbackFont.Fonts(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFallbackFontFontsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.FallbackFont.Fonts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFallbackFontFontsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.FallbackFont.Fonts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFallbackFontFontsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FallbackFont.Fonts(toValue(params)).get({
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

export function getGenresQueryKey(options?: Parameters<typeof client.Genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres', keyArgs] as const
}

export function getGenresQueryOptions(options?: Parameters<typeof client.Genres.get>[0]) {
  return {
    queryKey: getGenresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenres<
  TData = Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Genres.get({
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

export function getGenresGenreNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  options?: Parameters<ReturnType<typeof client.Genres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{genreName}', toValue(params), keyArgs] as const
}

export function getGenresGenreNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  options?: Parameters<ReturnType<typeof client.Genres>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenresGenreNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Genres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenresGenreName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenresGenreNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGenresGenreNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Genres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Genres',
    '/Genres/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGenresNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenresNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Genres(toValue(params))
        .Images(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenresNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenresNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGenresNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Genres(toValue(params))
          .Images(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadGenresNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Genres',
    '/Genres/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHeadGenresNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadGenresNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Genres(toValue(params))
        .Images(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadGenresNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadGenresNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadGenresNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Genres(toValue(params))
          .Images(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Genres',
    '/Genres/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getGenresNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Genres(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenresNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGenresNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Genres(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadGenresNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Genres',
    '/Genres/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadGenresNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Genres(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadGenresNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Genres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Genres>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadGenresNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Genres(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetUtcTimeQueryKey() {
  return ['GetUtcTime', '/GetUtcTime'] as const
}

export function getGetUtcTimeQueryOptions(options?: Parameters<typeof client.GetUtcTime.get>[0]) {
  return {
    queryKey: getGetUtcTimeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GetUtcTime.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetUtcTime<
  TData = Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GetUtcTime.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
          ReturnType<typeof getGetUtcTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GetUtcTime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetUtcTimeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GetUtcTime.get({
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

export function getImagesGeneralQueryKey() {
  return ['Images', '/Images/General'] as const
}

export function getImagesGeneralQueryOptions(
  options?: Parameters<typeof client.Images.General.get>[0],
) {
  return {
    queryKey: getImagesGeneralQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.General.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesGeneral<
  TData = Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.General.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
          ReturnType<typeof getImagesGeneralQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Images.General.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImagesGeneralQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.General.get({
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

export function getImagesGeneralNameTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.General>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.General>>[0]>,
) {
  return ['Images', '/Images/General/{name}/{type}', toValue(params), toValue(params2)] as const
}

export function getImagesGeneralNameTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.General>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.General>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Images.General>>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesGeneralNameTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.General(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesGeneralNameType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.General>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.General>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesGeneralNameTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.General>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesGeneralNameTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.General(toValue(params))(toValue(params2)).get({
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

export function getImagesMediaInfoQueryKey() {
  return ['Images', '/Images/MediaInfo'] as const
}

export function getImagesMediaInfoQueryOptions(
  options?: Parameters<typeof client.Images.MediaInfo.get>[0],
) {
  return {
    queryKey: getImagesMediaInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.MediaInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesMediaInfo<
  TData = Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
          ReturnType<typeof getImagesMediaInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Images.MediaInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImagesMediaInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.MediaInfo.get({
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

export function getImagesMediaInfoThemeNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.MediaInfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.MediaInfo>>[0]>,
) {
  return ['Images', '/Images/MediaInfo/{theme}/{name}', toValue(params), toValue(params2)] as const
}

export function getImagesMediaInfoThemeNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.MediaInfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.MediaInfo>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesMediaInfoThemeNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.MediaInfo(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesMediaInfoThemeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.MediaInfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.MediaInfo>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesMediaInfoThemeNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesMediaInfoThemeNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.MediaInfo(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesRatingsQueryKey() {
  return ['Images', '/Images/Ratings'] as const
}

export function getImagesRatingsQueryOptions(
  options?: Parameters<typeof client.Images.Ratings.get>[0],
) {
  return {
    queryKey: getImagesRatingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.Ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesRatings<
  TData = Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
          ReturnType<typeof getImagesRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Images.Ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImagesRatingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.Ratings.get({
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

export function getImagesRatingsThemeNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Ratings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.Ratings>>[0]>,
) {
  return ['Images', '/Images/Ratings/{theme}/{name}', toValue(params), toValue(params2)] as const
}

export function getImagesRatingsThemeNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Ratings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.Ratings>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesRatingsThemeNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.Ratings(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesRatingsThemeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Ratings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Images.Ratings>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesRatingsThemeNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesRatingsThemeNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.Ratings(toValue(params))(toValue(params2)).get({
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

export function getImagesRemoteQueryKey(options: Parameters<typeof client.Images.Remote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/Remote', keyArgs] as const
}

export function getImagesRemoteQueryOptions(
  options: Parameters<typeof client.Images.Remote.get>[0],
) {
  return {
    queryKey: getImagesRemoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.Remote.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesRemote<
  TData = Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Remote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
          ReturnType<typeof getImagesRemoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Images.Remote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getImagesRemoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.Remote.get({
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

export function getItemsQueryKey(options?: Parameters<typeof client.Items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items', keyArgs] as const
}

export function getItemsQueryOptions(options?: Parameters<typeof client.Items.get>[0]) {
  return {
    queryKey: getItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItems<
  TData = Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
          ReturnType<typeof getItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Items.get({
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

export function useDeleteItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Items.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Items.delete>[0]
            options?: Parameters<typeof client.Items.delete>[1]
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
  const mutationDefaults = getDeleteItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsCountsQueryKey(options?: Parameters<typeof client.Items.Counts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Counts', keyArgs] as const
}

export function getItemsCountsQueryOptions(
  options?: Parameters<typeof client.Items.Counts.get>[0],
) {
  return {
    queryKey: getItemsCountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Items.Counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItemsCounts<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Counts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
          ReturnType<typeof getItemsCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Counts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemsCountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Items.Counts.get({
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

export function getItemsFiltersQueryKey(options?: Parameters<typeof client.Items.Filters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Filters', keyArgs] as const
}

export function getItemsFiltersQueryOptions(
  options?: Parameters<typeof client.Items.Filters.get>[0],
) {
  return {
    queryKey: getItemsFiltersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Items.Filters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItemsFilters<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
          ReturnType<typeof getItemsFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Filters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemsFiltersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Items.Filters.get({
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

export function getItemsFilters2QueryKey(
  options?: Parameters<typeof client.Items.Filters2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Filters2', keyArgs] as const
}

export function getItemsFilters2QueryOptions(
  options?: Parameters<typeof client.Items.Filters2.get>[0],
) {
  return {
    queryKey: getItemsFilters2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Items.Filters2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItemsFilters2<
  TData = Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
          ReturnType<typeof getItemsFilters2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Items.Filters2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemsFilters2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Items.Filters2.get({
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

export function getPostItemsRemoteSearchApplyItemIdMutationKey() {
  return ['Items', '/Items/RemoteSearch/Apply/{itemId}', 'POST'] as const
}

export function getPostItemsRemoteSearchApplyItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Items.RemoteSearch.Apply>[0]>) {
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
      const { data, error } = await client.Items.RemoteSearch.Apply(toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsRemoteSearchApplyItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items.RemoteSearch.Apply>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchApplyItemIdMutationOptions<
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

export function usePostItemsRemoteSearchBook<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchBookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchBoxSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchBoxSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsRemoteSearchImageQueryKey(
  options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/RemoteSearch/Image', keyArgs] as const
}

export function getItemsRemoteSearchImageQueryOptions(
  options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0],
) {
  return {
    queryKey: getItemsRemoteSearchImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Items.RemoteSearch.Image.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useItemsRemoteSearchImage<
  TData = Extract<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsRemoteSearchImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getItemsRemoteSearchImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Items.RemoteSearch.Image.get({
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

export function usePostItemsRemoteSearchMovie<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchMovieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchMusicAlbum<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchMusicAlbumMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchMusicArtist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchMusicArtistMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchMusicVideo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchMusicVideoMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchPerson<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchPersonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchSeries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchSeriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostItemsRemoteSearchTrailer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsRemoteSearchTrailerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsIdInstantMixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{id}/InstantMix', toValue(params), keyArgs] as const
}

export function getItemsIdInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsIdInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsIdInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsIdInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostItemsItemIdMutationKey() {
  return ['Items', '/Items/{itemId}', 'POST'] as const
}

export function getPostItemsItemIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteItemsItemIdMutationKey() {
  return ['Items', '/Items/{itemId}', 'DELETE'] as const
}

export function getDeleteItemsItemIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemsItemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemsItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsItemIdAncestorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Ancestors', toValue(params), keyArgs] as const
}

export function getItemsItemIdAncestorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdAncestorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Ancestors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdAncestors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdAncestorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdAncestorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Ancestors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).ContentType.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdContentType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdContentTypeMutationOptions<TError, TOnMutateResult>(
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

export function getItemsItemIdCriticReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/CriticReviews', toValue(params)] as const
}

export function getItemsItemIdCriticReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['CriticReviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdCriticReviewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .CriticReviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdCriticReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdCriticReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['CriticReviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdCriticReviewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .CriticReviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/Download', toValue(params)] as const
}

export function getItemsItemIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['Download']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdExternalIdInfosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/ExternalIdInfos', toValue(params)] as const
}

export function getItemsItemIdExternalIdInfosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdExternalIdInfosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .ExternalIdInfos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdExternalIdInfos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdExternalIdInfosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdExternalIdInfosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .ExternalIdInfos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/File', toValue(params)] as const
}

export function getItemsItemIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['File']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .File.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['File']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .File.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/Images', toValue(params)] as const
}

export function getItemsItemIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['Images']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getItemsItemIdImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getItemsItemIdImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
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
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdImagesImageTypeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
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
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemsItemIdImagesImageTypeMutationOptions<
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

export function getHeadItemsItemIdImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHeadItemsItemIdImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadItemsItemIdImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadItemsItemIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadItemsItemIdImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadItemsItemIdImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getItemsItemIdImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getItemsItemIdImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getItemsItemIdImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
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
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdImagesImageTypeImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdImagesImageTypeImageIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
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
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemsItemIdImagesImageTypeImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemsItemIdImagesImageTypeImageIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadItemsItemIdImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadItemsItemIdImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadItemsItemIdImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadItemsItemIdImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadItemsItemIdImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadItemsItemIdImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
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
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .Index.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdImagesImageTypeImageIndexIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdImagesImageTypeImageIndexIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >[0]
  >,
  params8: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >[0]
  >,
  params9: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    toValue(params7),
    toValue(params8),
    toValue(params9),
    keyArgs,
  ] as const
}

export function getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >[0]
  >,
  params8: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >[0]
  >,
  params9: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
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
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
          toValue(params6),
        )(toValue(params7))(toValue(params8))(toValue(params9))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >[0]
  >,
  params8: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >[0]
  >,
  params9: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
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
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
            toValue(params6),
          )(toValue(params7))(toValue(params8))(toValue(params9))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >[0]
  >,
  params8: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >[0]
  >,
  params9: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    toValue(params7),
    toValue(params8),
    toValue(params9),
    keyArgs,
  ] as const
}

export function getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >[0]
  >,
  params8: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >[0]
  >,
  params9: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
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
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Images(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
          toValue(params6),
        )(toValue(params7))(toValue(params8))(toValue(params9))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Items>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
      >
    >[0]
  >,
  params8: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>>
        >
      >
    >[0]
  >,
  params9: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>>
            >
          >
        >
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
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
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Images(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
            toValue(params6),
          )(toValue(params7))(toValue(params8))(toValue(params9))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdMetadataEditorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/MetadataEditor', toValue(params)] as const
}

export function getItemsItemIdMetadataEditorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['MetadataEditor']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdMetadataEditorQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .MetadataEditor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdMetadataEditor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdMetadataEditorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['MetadataEditor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdMetadataEditorQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .MetadataEditor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdPlaybackInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/PlaybackInfo', toValue(params), keyArgs] as const
}

export function getItemsItemIdPlaybackInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdPlaybackInfoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .PlaybackInfo.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdPlaybackInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdPlaybackInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdPlaybackInfoQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .PlaybackInfo.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).PlaybackInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdPlaybackInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdPlaybackInfoMutationOptions<TError, TOnMutateResult>(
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

export function getPostItemsItemIdRefreshMutationKey() {
  return ['Items', '/Items/{itemId}/Refresh', 'POST'] as const
}

export function getPostItemsItemIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client.Items(toValue(params)).Refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdRefreshMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsItemIdRemoteImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/RemoteImages', toValue(params), keyArgs] as const
}

export function getItemsItemIdRemoteImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdRemoteImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .RemoteImages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdRemoteImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdRemoteImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdRemoteImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .RemoteImages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>) {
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
      const { data, error } = await client
        .Items(toValue(params))
        .RemoteImages.Download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdRemoteImagesDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdRemoteImagesDownloadMutationOptions<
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

export function getItemsItemIdRemoteImagesProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
) {
  return ['Items', '/Items/{itemId}/RemoteImages/Providers', toValue(params)] as const
}

export function getItemsItemIdRemoteImagesProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdRemoteImagesProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .RemoteImages.Providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdRemoteImagesProviders<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdRemoteImagesProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdRemoteImagesProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .RemoteImages.Providers.get({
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

export function getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Items',
    '/Items/{itemId}/RemoteSearch/Subtitles/{language}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getItemsItemIdRemoteSearchSubtitlesLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .RemoteSearch.Subtitles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdRemoteSearchSubtitlesLanguage<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getItemsItemIdRemoteSearchSubtitlesLanguageQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .RemoteSearch.Subtitles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0]
  >,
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
        .Items(toValue(params))
        .RemoteSearch.Subtitles(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsItemIdRemoteSearchSubtitlesSubtitleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdMutationOptions<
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

export function getItemsItemIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Similar', toValue(params), keyArgs] as const
}

export function getItemsItemIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .Similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdThemeMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeMedia', toValue(params), keyArgs] as const
}

export function getItemsItemIdThemeMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdThemeMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .ThemeMedia.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdThemeMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdThemeMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdThemeMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .ThemeMedia.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdThemeSongsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeSongs', toValue(params), keyArgs] as const
}

export function getItemsItemIdThemeSongsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdThemeSongsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .ThemeSongs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdThemeSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdThemeSongsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdThemeSongsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .ThemeSongs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getItemsItemIdThemeVideosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeVideos', toValue(params), keyArgs] as const
}

export function getItemsItemIdThemeVideosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0],
) {
  return {
    queryKey: computed(() => getItemsItemIdThemeVideosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Items(toValue(params))
        .ThemeVideos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useItemsItemIdThemeVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getItemsItemIdThemeVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getItemsItemIdThemeVideosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Items(toValue(params))
          .ThemeVideos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLibrariesAvailableOptionsQueryKey(
  options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Libraries', '/Libraries/AvailableOptions', keyArgs] as const
}

export function getLibrariesAvailableOptionsQueryOptions(
  options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0],
) {
  return {
    queryKey: getLibrariesAvailableOptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Libraries.AvailableOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLibrariesAvailableOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLibrariesAvailableOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLibrariesAvailableOptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Libraries.AvailableOptions.get({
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

export function usePostLibraryMediaUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Media.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryMediaUpdatedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLibraryMediaFoldersQueryKey(
  options?: Parameters<typeof client.Library.MediaFolders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Library', '/Library/MediaFolders', keyArgs] as const
}

export function getLibraryMediaFoldersQueryOptions(
  options?: Parameters<typeof client.Library.MediaFolders.get>[0],
) {
  return {
    queryKey: getLibraryMediaFoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Library.MediaFolders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLibraryMediaFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.MediaFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.MediaFolders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Library.MediaFolders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLibraryMediaFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.MediaFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLibraryMediaFoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Library.MediaFolders.get({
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

export function usePostLibraryMoviesAdded<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Added.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryMoviesAddedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLibraryMoviesUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryMoviesUpdatedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLibraryPhysicalPathsQueryKey() {
  return ['Library', '/Library/PhysicalPaths'] as const
}

export function getLibraryPhysicalPathsQueryOptions(
  options?: Parameters<typeof client.Library.PhysicalPaths.get>[0],
) {
  return {
    queryKey: getLibraryPhysicalPathsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Library.PhysicalPaths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLibraryPhysicalPaths<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLibraryPhysicalPathsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.PhysicalPaths.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLibraryPhysicalPathsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Library.PhysicalPaths.get({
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

export function getLibraryRefreshQueryKey() {
  return ['Library', '/Library/Refresh'] as const
}

export function getLibraryRefreshQueryOptions(
  options?: Parameters<typeof client.Library.Refresh.get>[0],
) {
  return {
    queryKey: getLibraryRefreshQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Library.Refresh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLibraryRefresh<
  TData = Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
          ReturnType<typeof getLibraryRefreshQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.Refresh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLibraryRefreshQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Library.Refresh.get({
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

export function usePostLibrarySeriesAdded<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Added.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibrarySeriesAddedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLibrarySeriesUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Updated.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibrarySeriesUpdatedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLibraryVirtualFoldersQueryKey() {
  return ['Library', '/Library/VirtualFolders'] as const
}

export function getLibraryVirtualFoldersQueryOptions(
  options?: Parameters<typeof client.Library.VirtualFolders.get>[0],
) {
  return {
    queryKey: getLibraryVirtualFoldersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Library.VirtualFolders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLibraryVirtualFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLibraryVirtualFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Library.VirtualFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLibraryVirtualFoldersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Library.VirtualFolders.get({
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

export function usePostLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryVirtualFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLibraryVirtualFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLibraryVirtualFoldersLibraryOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryVirtualFoldersLibraryOptionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLibraryVirtualFoldersName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryVirtualFoldersNameMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLibraryVirtualFoldersPaths<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryVirtualFoldersPathsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLibraryVirtualFoldersPaths<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLibraryVirtualFoldersPathsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLibraryVirtualFoldersPathsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibraryVirtualFoldersPathsUpdateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLiveStreamsClose<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveStreamsCloseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLiveStreamsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveStreamsOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvChannelMappingOptionsQueryKey(
  options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/ChannelMappingOptions', keyArgs] as const
}

export function getLiveTvChannelMappingOptionsQueryOptions(
  options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0],
) {
  return {
    queryKey: getLiveTvChannelMappingOptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.ChannelMappingOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvChannelMappingOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvChannelMappingOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvChannelMappingOptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.ChannelMappingOptions.get({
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

export function usePostLiveTvChannelMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvChannelMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvChannelsQueryKey(
  options?: Parameters<typeof client.LiveTv.Channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Channels', keyArgs] as const
}

export function getLiveTvChannelsQueryOptions(
  options?: Parameters<typeof client.LiveTv.Channels.get>[0],
) {
  return {
    queryKey: getLiveTvChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvChannels<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
          ReturnType<typeof getLiveTvChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Channels.get({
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

export function getLiveTvChannelsChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Channels>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Channels/{channelId}', toValue(params), keyArgs] as const
}

export function getLiveTvChannelsChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Channels>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvChannelsChannelIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Channels(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvChannelsChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvChannelsChannelIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Channels(toValue(params)).get({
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

export function getLiveTvGuideInfoQueryKey() {
  return ['LiveTv', '/LiveTv/GuideInfo'] as const
}

export function getLiveTvGuideInfoQueryOptions(
  options?: Parameters<typeof client.LiveTv.GuideInfo.get>[0],
) {
  return {
    queryKey: getLiveTvGuideInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.GuideInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvGuideInfo<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
          ReturnType<typeof getLiveTvGuideInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.GuideInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvGuideInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.GuideInfo.get({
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

export function getLiveTvInfoQueryKey() {
  return ['LiveTv', '/LiveTv/Info'] as const
}

export function getLiveTvInfoQueryOptions(options?: Parameters<typeof client.LiveTv.Info.get>[0]) {
  return {
    queryKey: getLiveTvInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvInfo<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
          ReturnType<typeof getLiveTvInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Info.get({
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

export function usePostLiveTvListingProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvListingProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLiveTvListingProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveTvListingProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvListingProvidersDefaultQueryKey() {
  return ['LiveTv', '/LiveTv/ListingProviders/Default'] as const
}

export function getLiveTvListingProvidersDefaultQueryOptions(
  options?: Parameters<typeof client.LiveTv.ListingProviders.Default.get>[0],
) {
  return {
    queryKey: getLiveTvListingProvidersDefaultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.ListingProviders.Default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvListingProvidersDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvListingProvidersDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ListingProviders.Default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvListingProvidersDefaultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.ListingProviders.Default.get({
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

export function getLiveTvListingProvidersLineupsQueryKey(
  options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/ListingProviders/Lineups', keyArgs] as const
}

export function getLiveTvListingProvidersLineupsQueryOptions(
  options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0],
) {
  return {
    queryKey: getLiveTvListingProvidersLineupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.ListingProviders.Lineups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvListingProvidersLineups<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvListingProvidersLineupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvListingProvidersLineupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.ListingProviders.Lineups.get({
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

export function getLiveTvListingProvidersSchedulesDirectCountriesQueryKey() {
  return ['LiveTv', '/LiveTv/ListingProviders/SchedulesDirect/Countries'] as const
}

export function getLiveTvListingProvidersSchedulesDirectCountriesQueryOptions(
  options?: Parameters<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>[0],
) {
  return {
    queryKey: getLiveTvListingProvidersSchedulesDirectCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.ListingProviders.SchedulesDirect.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvListingProvidersSchedulesDirectCountries<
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
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvListingProvidersSchedulesDirectCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvListingProvidersSchedulesDirectCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.ListingProviders.SchedulesDirect.Countries.get({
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

export function getLiveTvLiveRecordingsRecordingIdStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.LiveRecordings>[0]>,
) {
  return ['LiveTv', '/LiveTv/LiveRecordings/{recordingId}/stream', toValue(params)] as const
}

export function getLiveTvLiveRecordingsRecordingIdStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.LiveRecordings>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvLiveRecordingsRecordingIdStreamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.LiveRecordings(toValue(params)).stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvLiveRecordingsRecordingIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.LiveRecordings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvLiveRecordingsRecordingIdStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvLiveRecordingsRecordingIdStreamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.LiveRecordings(toValue(params)).stream.get({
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

export function getLiveTvProgramsQueryKey(
  options?: Parameters<typeof client.LiveTv.Programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs', keyArgs] as const
}

export function getLiveTvProgramsQueryOptions(
  options?: Parameters<typeof client.LiveTv.Programs.get>[0],
) {
  return {
    queryKey: getLiveTvProgramsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvPrograms<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
          ReturnType<typeof getLiveTvProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvProgramsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Programs.get({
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

export function usePostLiveTvPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.Programs.post>[0]
            options?: Parameters<typeof client.LiveTv.Programs.post>[1]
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
  const mutationDefaults = getPostLiveTvProgramsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvProgramsRecommendedQueryKey(
  options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs/Recommended', keyArgs] as const
}

export function getLiveTvProgramsRecommendedQueryOptions(
  options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0],
) {
  return {
    queryKey: getLiveTvProgramsRecommendedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Programs.Recommended.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvProgramsRecommended<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvProgramsRecommendedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvProgramsRecommendedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Programs.Recommended.get({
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

export function getLiveTvProgramsProgramIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Programs>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs/{programId}', toValue(params), keyArgs] as const
}

export function getLiveTvProgramsProgramIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Programs>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvProgramsProgramIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Programs(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvProgramsProgramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvProgramsProgramIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvProgramsProgramIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Programs(toValue(params)).get({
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

export function getLiveTvRecordingsQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings', keyArgs] as const
}

export function getLiveTvRecordingsQueryOptions(
  options?: Parameters<typeof client.LiveTv.Recordings.get>[0],
) {
  return {
    queryKey: getLiveTvRecordingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvRecordings<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvRecordingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Recordings.get({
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

export function getLiveTvRecordingsFoldersQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Folders', keyArgs] as const
}

export function getLiveTvRecordingsFoldersQueryOptions(
  options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0],
) {
  return {
    queryKey: getLiveTvRecordingsFoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Recordings.Folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvRecordingsFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvRecordingsFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvRecordingsFoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Recordings.Folders.get({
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

export function getLiveTvRecordingsGroupsQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Groups', keyArgs] as const
}

export function getLiveTvRecordingsGroupsQueryOptions(
  options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0],
) {
  return {
    queryKey: getLiveTvRecordingsGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Recordings.Groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvRecordingsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvRecordingsGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvRecordingsGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Recordings.Groups.get({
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

export function getLiveTvRecordingsGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings.Groups>[0]>,
) {
  return ['LiveTv', '/LiveTv/Recordings/Groups/{groupId}', toValue(params)] as const
}

export function getLiveTvRecordingsGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings.Groups>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvRecordingsGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Recordings.Groups(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvRecordingsGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings.Groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvRecordingsGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvRecordingsGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Recordings.Groups(toValue(params)).get({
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

export function getLiveTvRecordingsSeriesQueryKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Series', keyArgs] as const
}

export function getLiveTvRecordingsSeriesQueryOptions(
  options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0],
) {
  return {
    queryKey: getLiveTvRecordingsSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Recordings.Series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvRecordingsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvRecordingsSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvRecordingsSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Recordings.Series.get({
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

export function getLiveTvRecordingsRecordingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/{recordingId}', toValue(params), keyArgs] as const
}

export function getLiveTvRecordingsRecordingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvRecordingsRecordingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Recordings(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvRecordingsRecordingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvRecordingsRecordingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvRecordingsRecordingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Recordings(toValue(params)).get({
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

export function getDeleteLiveTvRecordingsRecordingIdMutationKey() {
  return ['LiveTv', '/LiveTv/Recordings/{recordingId}', 'DELETE'] as const
}

export function getDeleteLiveTvRecordingsRecordingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings>[0]>) {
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
      const { data, error } = await client.LiveTv.Recordings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLiveTvRecordingsRecordingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Recordings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveTvRecordingsRecordingIdMutationOptions<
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

export function getLiveTvSeriesTimersQueryKey(
  options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/SeriesTimers', keyArgs] as const
}

export function getLiveTvSeriesTimersQueryOptions(
  options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0],
) {
  return {
    queryKey: getLiveTvSeriesTimersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.SeriesTimers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvSeriesTimers<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvSeriesTimersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvSeriesTimersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.SeriesTimers.get({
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

export function usePostLiveTvSeriesTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvSeriesTimersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvSeriesTimersTimerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>,
) {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', toValue(params)] as const
}

export function getLiveTvSeriesTimersTimerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvSeriesTimersTimerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.SeriesTimers(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvSeriesTimersTimerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvSeriesTimersTimerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvSeriesTimersTimerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.SeriesTimers(toValue(params)).get({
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

export function getPostLiveTvSeriesTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', 'POST'] as const
}

export function getPostLiveTvSeriesTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>) {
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
      const { data, error } = await client.LiveTv.SeriesTimers(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvSeriesTimersTimerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLiveTvSeriesTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', 'DELETE'] as const
}

export function getDeleteLiveTvSeriesTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>) {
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
      const { data, error } = await client.LiveTv.SeriesTimers(toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.SeriesTimers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveTvSeriesTimersTimerIdMutationOptions<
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

export function getLiveTvTimersQueryKey(options?: Parameters<typeof client.LiveTv.Timers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Timers', keyArgs] as const
}

export function getLiveTvTimersQueryOptions(
  options?: Parameters<typeof client.LiveTv.Timers.get>[0],
) {
  return {
    queryKey: getLiveTvTimersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Timers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvTimers<
  TData = Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
          ReturnType<typeof getLiveTvTimersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Timers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvTimersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Timers.get({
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

export function usePostLiveTvTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.LiveTv.Timers.post>[0]
            options?: Parameters<typeof client.LiveTv.Timers.post>[1]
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
  const mutationDefaults = getPostLiveTvTimersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvTimersDefaultsQueryKey(
  options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Timers/Defaults', keyArgs] as const
}

export function getLiveTvTimersDefaultsQueryOptions(
  options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0],
) {
  return {
    queryKey: getLiveTvTimersDefaultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Timers.Defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvTimersDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvTimersDefaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvTimersDefaultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Timers.Defaults.get({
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

export function getLiveTvTimersTimerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>,
) {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', toValue(params)] as const
}

export function getLiveTvTimersTimerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>,
  options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveTvTimersTimerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Timers(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvTimersTimerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvTimersTimerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveTvTimersTimerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Timers(toValue(params)).get({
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

export function getPostLiveTvTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', 'POST'] as const
}

export function getPostLiveTvTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>) {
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
      const { data, error } = await client.LiveTv.Timers(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvTimersTimerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLiveTvTimersTimerIdMutationKey() {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', 'DELETE'] as const
}

export function getDeleteLiveTvTimersTimerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>) {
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
      const { data, error } = await client.LiveTv.Timers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Timers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveTvTimersTimerIdMutationOptions<TError, TOnMutateResult>(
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

export function usePostLiveTvTunerHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvTunerHostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLiveTvTunerHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveTvTunerHostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveTvTunerHostsTypesQueryKey() {
  return ['LiveTv', '/LiveTv/TunerHosts/Types'] as const
}

export function getLiveTvTunerHostsTypesQueryOptions(
  options?: Parameters<typeof client.LiveTv.TunerHosts.Types.get>[0],
) {
  return {
    queryKey: getLiveTvTunerHostsTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.TunerHosts.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvTunerHostsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvTunerHostsTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.TunerHosts.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvTunerHostsTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.TunerHosts.Types.get({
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

export function getLiveTvTunersDiscoverQueryKey(
  options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Tuners/Discover', keyArgs] as const
}

export function getLiveTvTunersDiscoverQueryOptions(
  options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0],
) {
  return {
    queryKey: getLiveTvTunersDiscoverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Tuners.Discover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvTunersDiscover<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvTunersDiscoverQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvTunersDiscoverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Tuners.Discover.get({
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

export function getLiveTvTunersDiscvoverQueryKey(
  options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Tuners/Discvover', keyArgs] as const
}

export function getLiveTvTunersDiscvoverQueryOptions(
  options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0],
) {
  return {
    queryKey: getLiveTvTunersDiscvoverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.LiveTv.Tuners.Discvover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveTvTunersDiscvover<
  TData = Extract<
    Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveTvTunersDiscvoverQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveTvTunersDiscvoverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.LiveTv.Tuners.Discvover.get({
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

export function getPostLiveTvTunersTunerIdResetMutationKey() {
  return ['LiveTv', '/LiveTv/Tuners/{tunerId}/Reset', 'POST'] as const
}

export function getPostLiveTvTunersTunerIdResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Tuners>[0]>) {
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
      const { data, error } = await client.LiveTv.Tuners(toValue(params)).Reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLiveTvTunersTunerIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.LiveTv.Tuners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveTvTunersTunerIdResetMutationOptions<TError, TOnMutateResult>(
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

export function getLocalizationCountriesQueryKey() {
  return ['Localization', '/Localization/Countries'] as const
}

export function getLocalizationCountriesQueryOptions(
  options?: Parameters<typeof client.Localization.Countries.get>[0],
) {
  return {
    queryKey: getLocalizationCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Localization.Countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocalizationCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.Countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Localization.Countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocalizationCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.Countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocalizationCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Localization.Countries.get({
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

export function getLocalizationCulturesQueryKey() {
  return ['Localization', '/Localization/Cultures'] as const
}

export function getLocalizationCulturesQueryOptions(
  options?: Parameters<typeof client.Localization.Cultures.get>[0],
) {
  return {
    queryKey: getLocalizationCulturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Localization.Cultures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocalizationCultures<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Cultures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocalizationCulturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.Cultures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocalizationCulturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Localization.Cultures.get({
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

export function getLocalizationOptionsQueryKey() {
  return ['Localization', '/Localization/Options'] as const
}

export function getLocalizationOptionsQueryOptions(
  options?: Parameters<typeof client.Localization.Options.get>[0],
) {
  return {
    queryKey: getLocalizationOptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Localization.Options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocalizationOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.Options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Options.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.Options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Localization.Options.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocalizationOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.Options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocalizationOptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Localization.Options.get({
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

export function getLocalizationParentalRatingsQueryKey() {
  return ['Localization', '/Localization/ParentalRatings'] as const
}

export function getLocalizationParentalRatingsQueryOptions(
  options?: Parameters<typeof client.Localization.ParentalRatings.get>[0],
) {
  return {
    queryKey: getLocalizationParentalRatingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Localization.ParentalRatings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocalizationParentalRatings<
  TData = Extract<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocalizationParentalRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Localization.ParentalRatings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocalizationParentalRatingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Localization.ParentalRatings.get({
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

export function getMoviesRecommendationsQueryKey(
  options?: Parameters<typeof client.Movies.Recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Movies', '/Movies/Recommendations', keyArgs] as const
}

export function getMoviesRecommendationsQueryOptions(
  options?: Parameters<typeof client.Movies.Recommendations.get>[0],
) {
  return {
    queryKey: getMoviesRecommendationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Movies.Recommendations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMoviesRecommendations<
  TData = Extract<
    Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Movies.Recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoviesRecommendationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Movies.Recommendations.get({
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

export function getMoviesItemIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Movies>[0]>,
  options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Movies', '/Movies/{itemId}/Similar', toValue(params), keyArgs] as const
}

export function getMoviesItemIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Movies>[0]>,
  options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesItemIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Movies(toValue(params))
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMoviesItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesItemIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesItemIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Movies(toValue(params))
          .Similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMusicGenresQueryKey(options?: Parameters<typeof client.MusicGenres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres', keyArgs] as const
}

export function getMusicGenresQueryOptions(options?: Parameters<typeof client.MusicGenres.get>[0]) {
  return {
    queryKey: getMusicGenresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.MusicGenres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMusicGenres<
  TData = Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
          ReturnType<typeof getMusicGenresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.MusicGenres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMusicGenresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.MusicGenres.get({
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

export function getMusicGenresGenreNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{genreName}', toValue(params), keyArgs] as const
}

export function getMusicGenresGenreNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0],
) {
  return {
    queryKey: computed(() => getMusicGenresGenreNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMusicGenresGenreName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMusicGenresGenreNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMusicGenresGenreNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMusicGenresIdInstantMixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{id}/InstantMix', toValue(params), keyArgs] as const
}

export function getMusicGenresIdInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getMusicGenresIdInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMusicGenresIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMusicGenresIdInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMusicGenresIdInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMusicGenresNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMusicGenresNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMusicGenresNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .Images(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMusicGenresNameImagesImageType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMusicGenresNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMusicGenresNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .Images(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadMusicGenresNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHeadMusicGenresNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0],
) {
  return {
    queryKey: computed(() =>
      getHeadMusicGenresNameImagesImageTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .Images(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadMusicGenresNameImagesImageType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadMusicGenresNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadMusicGenresNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .Images(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMusicGenresNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getMusicGenresNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMusicGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMusicGenresNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMusicGenresNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMusicGenresNameImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'MusicGenres',
    '/MusicGenres/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadMusicGenresNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadMusicGenresNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadMusicGenresNameImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMusicGenresNameInstantMixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{name}/InstantMix', toValue(params), keyArgs] as const
}

export function getMusicGenresNameInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getMusicGenresNameInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .MusicGenres(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMusicGenresNameInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.MusicGenres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMusicGenresNameInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMusicGenresNameInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .MusicGenres(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostNotificationsAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsAdminMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsServicesQueryKey() {
  return ['Notifications', '/Notifications/Services'] as const
}

export function getNotificationsServicesQueryOptions(
  options?: Parameters<typeof client.Notifications.Services.get>[0],
) {
  return {
    queryKey: getNotificationsServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Notifications.Services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.Notifications.Services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Services.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Notifications.Services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Notifications.Services.get({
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

export function getNotificationsTypesQueryKey() {
  return ['Notifications', '/Notifications/Types'] as const
}

export function getNotificationsTypesQueryOptions(
  options?: Parameters<typeof client.Notifications.Types.get>[0],
) {
  return {
    queryKey: getNotificationsTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Notifications.Types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Notifications.Types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Notifications.Types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Notifications.Types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Notifications.Types.get({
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

export function getNotificationsUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
) {
  return ['Notifications', '/Notifications/{userId}', toValue(params)] as const
}

export function getNotificationsUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
  options?: Parameters<ReturnType<typeof client.Notifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Notifications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationsUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Notifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>) {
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
      const { data, error } = await client.Notifications(toValue(params)).Read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsUserIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsUserIdReadMutationOptions<TError, TOnMutateResult>(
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

export function getNotificationsUserIdSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
) {
  return ['Notifications', '/Notifications/{userId}/Summary', toValue(params)] as const
}

export function getNotificationsUserIdSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
  options?: Parameters<ReturnType<typeof client.Notifications>['Summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsUserIdSummaryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Notifications(toValue(params))
        .Summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsUserIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsUserIdSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Notifications>['Summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationsUserIdSummaryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Notifications(toValue(params))
          .Summary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>) {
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
      const { data, error } = await client.Notifications(toValue(params)).Unread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsUserIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsUserIdUnreadMutationOptions<TError, TOnMutateResult>(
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

export function getPackagesQueryKey() {
  return ['Packages', '/Packages'] as const
}

export function getPackagesQueryOptions(options?: Parameters<typeof client.Packages.get>[0]) {
  return {
    queryKey: getPackagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePackages<
  TData = Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
          ReturnType<typeof getPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPackagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Packages.get({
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

export function getPostPackagesInstalledNameMutationKey() {
  return ['Packages', '/Packages/Installed/{name}', 'POST'] as const
}

export function getPostPackagesInstalledNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Packages.Installed>[0]>) {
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
      const { data, error } = await client.Packages.Installed(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPackagesInstalledName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Packages.Installed>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPackagesInstalledNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePackagesInstallingPackageIdMutationKey() {
  return ['Packages', '/Packages/Installing/{packageId}', 'DELETE'] as const
}

export function getDeletePackagesInstallingPackageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Packages.Installing>[0]>) {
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
      const { data, error } = await client.Packages.Installing(toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeletePackagesInstallingPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Packages.Installing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePackagesInstallingPackageIdMutationOptions<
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

export function getPackagesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Packages>[0]>,
  options?: Parameters<ReturnType<typeof client.Packages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Packages', '/Packages/{name}', toValue(params), keyArgs] as const
}

export function getPackagesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Packages>[0]>,
  options?: Parameters<ReturnType<typeof client.Packages>['get']>[0],
) {
  return {
    queryKey: computed(() => getPackagesNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Packages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePackagesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPackagesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPackagesNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Packages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPersonsQueryKey(options?: Parameters<typeof client.Persons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons', keyArgs] as const
}

export function getPersonsQueryOptions(options?: Parameters<typeof client.Persons.get>[0]) {
  return {
    queryKey: getPersonsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Persons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePersons<
  TData = Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Persons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
          ReturnType<typeof getPersonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Persons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPersonsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Persons.get({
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

export function getPersonsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  options?: Parameters<ReturnType<typeof client.Persons>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}', toValue(params), keyArgs] as const
}

export function getPersonsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  options?: Parameters<ReturnType<typeof client.Persons>['get']>[0],
) {
  return {
    queryKey: computed(() => getPersonsNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Persons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePersonsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPersonsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Persons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPersonsNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Persons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPersonsNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Persons',
    '/Persons/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPersonsNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPersonsNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Persons(toValue(params))
        .Images(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePersonsNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPersonsNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPersonsNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Persons(toValue(params))
          .Images(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadPersonsNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Persons',
    '/Persons/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHeadPersonsNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadPersonsNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Persons(toValue(params))
        .Images(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadPersonsNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadPersonsNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadPersonsNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Persons(toValue(params))
          .Images(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPersonsNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Persons',
    '/Persons/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getPersonsNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPersonsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Persons(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePersonsNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPersonsNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPersonsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Persons(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadPersonsNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Persons',
    '/Persons/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadPersonsNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadPersonsNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Persons(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadPersonsNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Persons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Persons>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadPersonsNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadPersonsNameImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Persons(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlaybackBitrateTestQueryKey(
  options?: Parameters<typeof client.Playback.BitrateTest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playback', '/Playback/BitrateTest', keyArgs] as const
}

export function getPlaybackBitrateTestQueryOptions(
  options?: Parameters<typeof client.Playback.BitrateTest.get>[0],
) {
  return {
    queryKey: getPlaybackBitrateTestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Playback.BitrateTest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaybackBitrateTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaybackBitrateTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Playback.BitrateTest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaybackBitrateTestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Playback.BitrateTest.get({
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

export function usePostPlaylists<
  TError = Exclude<Awaited<ReturnType<typeof client.Playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Playlists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Playlists.post>[0]
            options?: Parameters<typeof client.Playlists.post>[1]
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
  const mutationDefaults = getPostPlaylistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlaylistsIdInstantMixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{id}/InstantMix', toValue(params), keyArgs] as const
}

export function getPlaylistsIdInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaylistsIdInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Playlists(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlaylistsIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaylistsIdInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlaylistsIdInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Playlists(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlaylistsPlaylistIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{playlistId}/Items', toValue(params), keyArgs] as const
}

export function getPlaylistsPlaylistIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaylistsPlaylistIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Playlists(toValue(params))
        .Items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlaylistsPlaylistIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaylistsPlaylistIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlaylistsPlaylistIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Playlists(toValue(params))
          .Items.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>) {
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
      const { data, error } = await client.Playlists(toValue(params)).Items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlaylistsPlaylistIdItemsMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePlaylistsPlaylistIdItemsMutationKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items', 'DELETE'] as const
}

export function getDeletePlaylistsPlaylistIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>) {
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
      const { data, error } = await client.Playlists(toValue(params)).Items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlaylistsPlaylistIdItemsMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Playlists>['Items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>[0]
  >,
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
        .Playlists(toValue(params))
        .Items(toValue(params2))
        .Move(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlaylistsPlaylistIdItemsItemIdMoveNewIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Playlists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Playlists>['Items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPluginsQueryKey() {
  return ['Plugins', '/Plugins'] as const
}

export function getPluginsQueryOptions(options?: Parameters<typeof client.Plugins.get>[0]) {
  return {
    queryKey: getPluginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Plugins.get({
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

export function usePostPluginsSecurityInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPluginsSecurityInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePluginsPluginIdMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}', 'DELETE'] as const
}

export function getDeletePluginsPluginIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>) {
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
      const { data, error } = await client.Plugins(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePluginsPluginId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePluginsPluginIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPluginsPluginIdConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
) {
  return ['Plugins', '/Plugins/{pluginId}/Configuration', toValue(params)] as const
}

export function getPluginsPluginIdConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['get']>[0],
) {
  return {
    queryKey: computed(() => getPluginsPluginIdConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Plugins(toValue(params))
        .Configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsPluginIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsPluginIdConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPluginsPluginIdConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Plugins(toValue(params))
          .Configuration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>) {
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
      const { data, error } = await client
        .Plugins(toValue(params))
        .Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPluginsPluginIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPluginsPluginIdConfigurationMutationOptions<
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

export function getPostPluginsPluginIdManifestMutationKey() {
  return ['Plugins', '/Plugins/{pluginId}/Manifest', 'POST'] as const
}

export function getPostPluginsPluginIdManifestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>) {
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
      const { data, error } = await client.Plugins(toValue(params)).Manifest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPluginsPluginIdManifest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPluginsPluginIdManifestMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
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
      const { data, error } = await client
        .Plugins(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePluginsPluginIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePluginsPluginIdVersionMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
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
      const { data, error } = await client
        .Plugins(toValue(params))(toValue(params2))
        .Disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPluginsPluginIdVersionDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPluginsPluginIdVersionDisableMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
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
      const { data, error } = await client
        .Plugins(toValue(params))(toValue(params2))
        .Enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPluginsPluginIdVersionEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPluginsPluginIdVersionEnableMutationOptions<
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

export function getPluginsPluginIdVersionImageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
) {
  return [
    'Plugins',
    '/Plugins/{pluginId}/{version}/Image',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPluginsPluginIdVersionImageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>[0],
) {
  return {
    queryKey: computed(() => getPluginsPluginIdVersionImageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Plugins(toValue(params))(toValue(params2))
        .Image.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsPluginIdVersionImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Plugins>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Plugins>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsPluginIdVersionImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPluginsPluginIdVersionImageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Plugins(toValue(params))(toValue(params2))
          .Image.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProvidersSubtitlesSubtitlesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Providers.Subtitles.Subtitles>[0]>,
) {
  return ['Providers', '/Providers/Subtitles/Subtitles/{id}', toValue(params)] as const
}

export function getProvidersSubtitlesSubtitlesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Providers.Subtitles.Subtitles>[0]>,
  options?: Parameters<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>[0],
) {
  return {
    queryKey: computed(() => getProvidersSubtitlesSubtitlesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Providers.Subtitles.Subtitles(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProvidersSubtitlesSubtitlesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Providers.Subtitles.Subtitles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvidersSubtitlesSubtitlesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProvidersSubtitlesSubtitlesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Providers.Subtitles.Subtitles(toValue(params)).get({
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

export function usePostQuickConnectActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuickConnectActivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuickConnectAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuickConnectAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuickConnectAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Available.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuickConnectAvailableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuickConnectConnectQueryKey(
  options: Parameters<typeof client.QuickConnect.Connect.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['QuickConnect', '/QuickConnect/Connect', keyArgs] as const
}

export function getQuickConnectConnectQueryOptions(
  options: Parameters<typeof client.QuickConnect.Connect.get>[0],
) {
  return {
    queryKey: getQuickConnectConnectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.QuickConnect.Connect.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuickConnectConnect<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuickConnectConnectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.QuickConnect.Connect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuickConnectConnectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.QuickConnect.Connect.get({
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

export function usePostQuickConnectDeauthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuickConnectDeauthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuickConnectInitiateQueryKey() {
  return ['QuickConnect', '/QuickConnect/Initiate'] as const
}

export function getQuickConnectInitiateQueryOptions(
  options?: Parameters<typeof client.QuickConnect.Initiate.get>[0],
) {
  return {
    queryKey: getQuickConnectInitiateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.QuickConnect.Initiate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuickConnectInitiate<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuickConnectInitiateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.QuickConnect.Initiate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuickConnectInitiateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.QuickConnect.Initiate.get({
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

export function getQuickConnectStatusQueryKey() {
  return ['QuickConnect', '/QuickConnect/Status'] as const
}

export function getQuickConnectStatusQueryOptions(
  options?: Parameters<typeof client.QuickConnect.Status.get>[0],
) {
  return {
    queryKey: getQuickConnectStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.QuickConnect.Status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuickConnectStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.QuickConnect.Status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.QuickConnect.Status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuickConnectStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.QuickConnect.Status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuickConnectStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.QuickConnect.Status.get({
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

export function getRepositoriesQueryKey() {
  return ['Repositories', '/Repositories'] as const
}

export function getRepositoriesQueryOptions(
  options?: Parameters<typeof client.Repositories.get>[0],
) {
  return {
    queryKey: getRepositoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Repositories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRepositories<
  TData = Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
          ReturnType<typeof getRepositoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Repositories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Repositories.get({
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

export function usePostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Repositories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Repositories.post>[0]
            options?: Parameters<typeof client.Repositories.post>[1]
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
  const mutationDefaults = getPostRepositoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScheduledTasksQueryKey(
  options?: Parameters<typeof client.ScheduledTasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ScheduledTasks', '/ScheduledTasks', keyArgs] as const
}

export function getScheduledTasksQueryOptions(
  options?: Parameters<typeof client.ScheduledTasks.get>[0],
) {
  return {
    queryKey: getScheduledTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ScheduledTasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScheduledTasks<
  TData = Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ScheduledTasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
          ReturnType<typeof getScheduledTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ScheduledTasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduledTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ScheduledTasks.get({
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

export function getPostScheduledTasksRunningTaskIdMutationKey() {
  return ['ScheduledTasks', '/ScheduledTasks/Running/{taskId}', 'POST'] as const
}

export function getPostScheduledTasksRunningTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks.Running>[0]>) {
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
      const { data, error } = await client.ScheduledTasks.Running(toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostScheduledTasksRunningTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks.Running>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScheduledTasksRunningTaskIdMutationOptions<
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

export function getDeleteScheduledTasksRunningTaskIdMutationKey() {
  return ['ScheduledTasks', '/ScheduledTasks/Running/{taskId}', 'DELETE'] as const
}

export function getDeleteScheduledTasksRunningTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks.Running>[0]>) {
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
      const { data, error } = await client.ScheduledTasks.Running(toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScheduledTasksRunningTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks.Running>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScheduledTasksRunningTaskIdMutationOptions<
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

export function getScheduledTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks>[0]>,
) {
  return ['ScheduledTasks', '/ScheduledTasks/{taskId}', toValue(params)] as const
}

export function getScheduledTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks>[0]>,
  options?: Parameters<ReturnType<typeof client.ScheduledTasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getScheduledTasksTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ScheduledTasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScheduledTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduledTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ScheduledTasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScheduledTasksTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ScheduledTasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks>[0]>) {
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
      const { data, error } = await client
        .ScheduledTasks(toValue(params))
        .Triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScheduledTasksTaskIdTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ScheduledTasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScheduledTasksTaskIdTriggersMutationOptions<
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

export function getSearchHintsQueryKey(options: Parameters<typeof client.Search.Hints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search/Hints', keyArgs] as const
}

export function getSearchHintsQueryOptions(options: Parameters<typeof client.Search.Hints.get>[0]) {
  return {
    queryKey: getSearchHintsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Search.Hints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchHints<
  TData = Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Hints.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchHintsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Search.Hints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchHintsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Search.Hints.get({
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

export function getSessionsQueryKey(options?: Parameters<typeof client.Sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Sessions', '/Sessions', keyArgs] as const
}

export function getSessionsQueryOptions(options?: Parameters<typeof client.Sessions.get>[0]) {
  return {
    queryKey: getSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSessions<
  TData = Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Sessions.get({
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

export function usePostSessionsCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsCapabilitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsCapabilitiesFull<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsCapabilitiesFullMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Sessions.Logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.Sessions.Logout.post>[0]
            options?: Parameters<typeof client.Sessions.Logout.post>[1]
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
  const mutationDefaults = getPostSessionsLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsPlaying<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsPlayingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsPlayingPing<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsPlayingPingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsPlayingProgress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsPlayingProgressMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsPlayingStopped<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsPlayingStoppedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSessionsViewing<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsViewingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>) {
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
      const { data, error } = await client.Sessions(toValue(params)).Command.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdCommandMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['Command']>[0]>,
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
      const { data, error } = await client
        .Sessions(toValue(params))
        .Command(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdCommandCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['Command']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdCommandCommandMutationOptions<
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

export function getPostSessionsSessionIdMessageMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Message', 'POST'] as const
}

export function getPostSessionsSessionIdMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>) {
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
      const { data, error } = await client.Sessions(toValue(params)).Message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdMessage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdMessageMutationOptions<TError, TOnMutateResult>(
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

export function getPostSessionsSessionIdPlayingMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Playing', 'POST'] as const
}

export function getPostSessionsSessionIdPlayingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>) {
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
      const { data, error } = await client.Sessions(toValue(params)).Playing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdPlaying<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdPlayingMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['Playing']>[0]>,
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
      const { data, error } = await client
        .Sessions(toValue(params))
        .Playing(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdPlayingCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['Playing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdPlayingCommandMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['System']>[0]>,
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
      const { data, error } = await client
        .Sessions(toValue(params))
        .System(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdSystemCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['System']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdSystemCommandMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['User']>[0]>,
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
      const { data, error } = await client
        .Sessions(toValue(params))
        .User(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['User']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdUserUserIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['User']>[0]>,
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
      const { data, error } = await client
        .Sessions(toValue(params))
        .User(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSessionsSessionIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Sessions>['User']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionsSessionIdUserUserIdMutationOptions<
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

export function getPostSessionsSessionIdViewingMutationKey() {
  return ['Sessions', '/Sessions/{sessionId}/Viewing', 'POST'] as const
}

export function getPostSessionsSessionIdViewingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>) {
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
      const { data, error } = await client.Sessions(toValue(params)).Viewing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdViewing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdViewingMutationOptions<TError, TOnMutateResult>(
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

export function getShowsNextUpQueryKey(options?: Parameters<typeof client.Shows.NextUp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/NextUp', keyArgs] as const
}

export function getShowsNextUpQueryOptions(
  options?: Parameters<typeof client.Shows.NextUp.get>[0],
) {
  return {
    queryKey: getShowsNextUpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shows.NextUp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShowsNextUp<
  TData = Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.NextUp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
          ReturnType<typeof getShowsNextUpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shows.NextUp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShowsNextUpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shows.NextUp.get({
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

export function getShowsUpcomingQueryKey(
  options?: Parameters<typeof client.Shows.Upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/Upcoming', keyArgs] as const
}

export function getShowsUpcomingQueryOptions(
  options?: Parameters<typeof client.Shows.Upcoming.get>[0],
) {
  return {
    queryKey: getShowsUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shows.Upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShowsUpcoming<
  TData = Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
          ReturnType<typeof getShowsUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shows.Upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShowsUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shows.Upcoming.get({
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

export function getShowsItemIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{itemId}/Similar', toValue(params), keyArgs] as const
}

export function getShowsItemIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsItemIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Shows(toValue(params))
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShowsItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsItemIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsItemIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Shows(toValue(params))
          .Similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsSeriesIdEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{seriesId}/Episodes', toValue(params), keyArgs] as const
}

export function getShowsSeriesIdEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsSeriesIdEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Shows(toValue(params))
        .Episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShowsSeriesIdEpisodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsSeriesIdEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsSeriesIdEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Shows(toValue(params))
          .Episodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsSeriesIdSeasonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{seriesId}/Seasons', toValue(params), keyArgs] as const
}

export function getShowsSeriesIdSeasonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsSeriesIdSeasonsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Shows(toValue(params))
        .Seasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShowsSeriesIdSeasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsSeriesIdSeasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsSeriesIdSeasonsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Shows(toValue(params))
          .Seasons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSongsIdInstantMixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Songs>[0]>,
  options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Songs', '/Songs/{id}/InstantMix', toValue(params), keyArgs] as const
}

export function getSongsIdInstantMixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Songs>[0]>,
  options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0],
) {
  return {
    queryKey: computed(() => getSongsIdInstantMixQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Songs(toValue(params))
        .InstantMix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSongsIdInstantMix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Songs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSongsIdInstantMixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSongsIdInstantMixQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Songs(toValue(params))
          .InstantMix.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostStartupComplete<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Complete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartupCompleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStartupConfigurationQueryKey() {
  return ['Startup', '/Startup/Configuration'] as const
}

export function getStartupConfigurationQueryOptions(
  options?: Parameters<typeof client.Startup.Configuration.get>[0],
) {
  return {
    queryKey: getStartupConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Startup.Configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStartupConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStartupConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Startup.Configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStartupConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Startup.Configuration.get({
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

export function usePostStartupConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartupConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStartupFirstUserQueryKey() {
  return ['Startup', '/Startup/FirstUser'] as const
}

export function getStartupFirstUserQueryOptions(
  options?: Parameters<typeof client.Startup.FirstUser.get>[0],
) {
  return {
    queryKey: getStartupFirstUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Startup.FirstUser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStartupFirstUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.Startup.FirstUser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Startup.FirstUser.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Startup.FirstUser.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStartupFirstUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Startup.FirstUser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStartupFirstUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Startup.FirstUser.get({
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

export function usePostStartupRemoteAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartupRemoteAccessMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStartupUserQueryKey() {
  return ['Startup', '/Startup/User'] as const
}

export function getStartupUserQueryOptions(
  options?: Parameters<typeof client.Startup.User.get>[0],
) {
  return {
    queryKey: getStartupUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Startup.User.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStartupUser<
  TData = Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
          ReturnType<typeof getStartupUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Startup.User.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStartupUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Startup.User.get({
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

export function usePostStartupUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Startup.User.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Startup.User.post>[0]
            options?: Parameters<typeof client.Startup.User.post>[1]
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
  const mutationDefaults = getPostStartupUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStudiosQueryKey(options?: Parameters<typeof client.Studios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios', keyArgs] as const
}

export function getStudiosQueryOptions(options?: Parameters<typeof client.Studios.get>[0]) {
  return {
    queryKey: getStudiosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Studios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStudios<
  TData = Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Studios.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
          ReturnType<typeof getStudiosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Studios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStudiosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Studios.get({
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

export function getStudiosNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  options?: Parameters<ReturnType<typeof client.Studios>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}', toValue(params), keyArgs] as const
}

export function getStudiosNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  options?: Parameters<ReturnType<typeof client.Studios>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiosNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Studios(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiosName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiosNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Studios>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudiosNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Studios(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiosNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Studios',
    '/Studios/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStudiosNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudiosNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Studios(toValue(params))
        .Images(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiosNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiosNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStudiosNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Studios(toValue(params))
          .Images(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadStudiosNameImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Studios',
    '/Studios/{name}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHeadStudiosNameImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadStudiosNameImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Studios(toValue(params))
        .Images(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadStudiosNameImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadStudiosNameImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadStudiosNameImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Studios(toValue(params))
          .Images(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudiosNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Studios',
    '/Studios/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getStudiosNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStudiosNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Studios(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudiosNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStudiosNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStudiosNameImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Studios(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadStudiosNameImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Studios',
    '/Studios/{name}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadStudiosNameImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadStudiosNameImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Studios(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadStudiosNameImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Studios>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Studios>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadStudiosNameImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadStudiosNameImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Studios(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostSyncPlayBuffering<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlayBufferingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayJoin<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Join.post>[0]
            options?: Parameters<typeof client.SyncPlay.Join.post>[1]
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
  const mutationDefaults = getPostSyncPlayJoinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayLeave<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Leave.post>[0]
            options?: Parameters<typeof client.SyncPlay.Leave.post>[1]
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
  const mutationDefaults = getPostSyncPlayLeaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncPlayListQueryKey() {
  return ['SyncPlay', '/SyncPlay/List'] as const
}

export function getSyncPlayListQueryOptions(
  options?: Parameters<typeof client.SyncPlay.List.get>[0],
) {
  return {
    queryKey: getSyncPlayListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.SyncPlay.List.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSyncPlayList<
  TData = Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.List.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
          ReturnType<typeof getSyncPlayListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.SyncPlay.List.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSyncPlayListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.SyncPlay.List.get({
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

export function usePostSyncPlayMovePlaylistItem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlayMovePlaylistItemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayNew<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.New.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.New.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.New.post>[0]
            options?: Parameters<typeof client.SyncPlay.New.post>[1]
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
  const mutationDefaults = getPostSyncPlayNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayNextItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlayNextItemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayPause<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Pause.post>[0]
            options?: Parameters<typeof client.SyncPlay.Pause.post>[1]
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
  const mutationDefaults = getPostSyncPlayPauseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayPing<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Ping.post>[0]
            options?: Parameters<typeof client.SyncPlay.Ping.post>[1]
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
  const mutationDefaults = getPostSyncPlayPingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayPreviousItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlayPreviousItemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Queue.post>[0]
            options?: Parameters<typeof client.SyncPlay.Queue.post>[1]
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
  const mutationDefaults = getPostSyncPlayQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayReady<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Ready.post>[0]
            options?: Parameters<typeof client.SyncPlay.Ready.post>[1]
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
  const mutationDefaults = getPostSyncPlayReadyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayRemoveFromPlaylist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlayRemoveFromPlaylistMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlaySeek<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SyncPlay.Seek.post>[0]
            options?: Parameters<typeof client.SyncPlay.Seek.post>[1]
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
  const mutationDefaults = getPostSyncPlaySeekMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlaySetIgnoreWait<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlaySetIgnoreWaitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlaySetNewQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlaySetNewQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlaySetPlaylistItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlaySetPlaylistItemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlaySetRepeatMode<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlaySetRepeatModeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlaySetShuffleMode<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlaySetShuffleModeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayStop<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.SyncPlay.Stop.post>[0]
            options?: Parameters<typeof client.SyncPlay.Stop.post>[1]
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
  const mutationDefaults = getPostSyncPlayStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncPlayUnpause<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPlayUnpauseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemActivityLogEntriesQueryKey(
  options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['System', '/System/ActivityLog/Entries', keyArgs] as const
}

export function getSystemActivityLogEntriesQueryOptions(
  options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0],
) {
  return {
    queryKey: getSystemActivityLogEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.ActivityLog.Entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemActivityLogEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemActivityLogEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemActivityLogEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.ActivityLog.Entries.get({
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

export function getSystemConfigurationQueryKey() {
  return ['System', '/System/Configuration'] as const
}

export function getSystemConfigurationQueryOptions(
  options?: Parameters<typeof client.System.Configuration.get>[0],
) {
  return {
    queryKey: getSystemConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Configuration.get({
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

export function usePostSystemConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemConfigurationMetadataOptionsDefaultQueryKey() {
  return ['System', '/System/Configuration/MetadataOptions/Default'] as const
}

export function getSystemConfigurationMetadataOptionsDefaultQueryOptions(
  options?: Parameters<typeof client.System.Configuration.MetadataOptions.Default.get>[0],
) {
  return {
    queryKey: getSystemConfigurationMetadataOptionsDefaultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Configuration.MetadataOptions.Default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemConfigurationMetadataOptionsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemConfigurationMetadataOptionsDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Configuration.MetadataOptions.Default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemConfigurationMetadataOptionsDefaultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Configuration.MetadataOptions.Default.get({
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

export function getSystemConfigurationKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.System.Configuration>[0]>,
) {
  return ['System', '/System/Configuration/{key}', toValue(params)] as const
}

export function getSystemConfigurationKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.System.Configuration>[0]>,
  options?: Parameters<ReturnType<typeof client.System.Configuration>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemConfigurationKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Configuration(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemConfigurationKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.System.Configuration>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemConfigurationKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.System.Configuration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSystemConfigurationKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Configuration(toValue(params)).get({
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

export function getPostSystemConfigurationKeyMutationKey() {
  return ['System', '/System/Configuration/{key}', 'POST'] as const
}

export function getPostSystemConfigurationKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.System.Configuration>[0]>) {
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
      const { data, error } = await client.System.Configuration(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemConfigurationKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.System.Configuration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemConfigurationKeyMutationOptions<TError, TOnMutateResult>(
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

export function getSystemEndpointQueryKey() {
  return ['System', '/System/Endpoint'] as const
}

export function getSystemEndpointQueryOptions(
  options?: Parameters<typeof client.System.Endpoint.get>[0],
) {
  return {
    queryKey: getSystemEndpointQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Endpoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Endpoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Endpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemEndpointQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Endpoint.get({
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

export function getSystemInfoQueryKey() {
  return ['System', '/System/Info'] as const
}

export function getSystemInfoQueryOptions(options?: Parameters<typeof client.System.Info.get>[0]) {
  return {
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Info.get({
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

export function getSystemInfoPublicQueryKey() {
  return ['System', '/System/Info/Public'] as const
}

export function getSystemInfoPublicQueryOptions(
  options?: Parameters<typeof client.System.Info.Public.get>[0],
) {
  return {
    queryKey: getSystemInfoPublicQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Info.Public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemInfoPublic<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.Info.Public.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.Info.Public.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.System.Info.Public.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemInfoPublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Info.Public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemInfoPublicQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Info.Public.get({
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

export function getSystemLogsQueryKey() {
  return ['System', '/System/Logs'] as const
}

export function getSystemLogsQueryOptions(options?: Parameters<typeof client.System.Logs.get>[0]) {
  return {
    queryKey: getSystemLogsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemLogs<
  TData = Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemLogsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Logs.get({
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

export function getSystemLogsLogQueryKey(
  options: Parameters<typeof client.System.Logs.Log.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['System', '/System/Logs/Log', keyArgs] as const
}

export function getSystemLogsLogQueryOptions(
  options: Parameters<typeof client.System.Logs.Log.get>[0],
) {
  return {
    queryKey: getSystemLogsLogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Logs.Log.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemLogsLog<
  TData = Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.Log.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemLogsLogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.System.Logs.Log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemLogsLogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Logs.Log.get({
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

export function usePostSystemMediaEncoderPath<
  TError = Exclude<Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemMediaEncoderPathMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemPingQueryKey() {
  return ['System', '/System/Ping'] as const
}

export function getSystemPingQueryOptions(options?: Parameters<typeof client.System.Ping.get>[0]) {
  return {
    queryKey: getSystemPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.Ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemPing<
  TData = Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.Ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.Ping.get({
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

export function usePostSystemPing<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.System.Ping.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.System.Ping.post>[0]
            options?: Parameters<typeof client.System.Ping.post>[1]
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
  const mutationDefaults = getPostSystemPingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.System.Restart.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.System.Restart.post>[0]
            options?: Parameters<typeof client.System.Restart.post>[1]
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
  const mutationDefaults = getPostSystemRestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.System.Shutdown.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.System.Shutdown.post>[0]
            options?: Parameters<typeof client.System.Shutdown.post>[1]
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
  const mutationDefaults = getPostSystemShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemWakeOnLanInfoQueryKey() {
  return ['System', '/System/WakeOnLanInfo'] as const
}

export function getSystemWakeOnLanInfoQueryOptions(
  options?: Parameters<typeof client.System.WakeOnLanInfo.get>[0],
) {
  return {
    queryKey: getSystemWakeOnLanInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.System.WakeOnLanInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemWakeOnLanInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemWakeOnLanInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.System.WakeOnLanInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemWakeOnLanInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.System.WakeOnLanInfo.get({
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

export function getTrailersQueryKey(options?: Parameters<typeof client.Trailers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Trailers', '/Trailers', keyArgs] as const
}

export function getTrailersQueryOptions(options?: Parameters<typeof client.Trailers.get>[0]) {
  return {
    queryKey: getTrailersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Trailers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTrailers<
  TData = Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Trailers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
          ReturnType<typeof getTrailersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Trailers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrailersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Trailers.get({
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

export function getTrailersItemIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Trailers>[0]>,
  options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Trailers', '/Trailers/{itemId}/Similar', toValue(params), keyArgs] as const
}

export function getTrailersItemIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Trailers>[0]>,
  options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getTrailersItemIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Trailers(toValue(params))
        .Similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTrailersItemIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Trailers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrailersItemIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTrailersItemIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Trailers(toValue(params))
          .Similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.Users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Users.get({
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

export function usePostUsersAuthenticateByName<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersAuthenticateByNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsersAuthenticateWithQuickConnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersAuthenticateWithQuickConnectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsersForgotPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersForgotPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsersForgotPasswordPin<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersForgotPasswordPinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeQueryKey() {
  return ['Users', '/Users/Me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.Users.Me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Users.Me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.Me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Users.Me.get({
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

export function usePostUsersNew<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.New.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Users.New.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Users.New.post>[0]
            options?: Parameters<typeof client.Users.New.post>[1]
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
  const mutationDefaults = getPostUsersNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersPublicQueryKey() {
  return ['Users', '/Users/Public'] as const
}

export function getUsersPublicQueryOptions(
  options?: Parameters<typeof client.Users.Public.get>[0],
) {
  return {
    queryKey: getUsersPublicQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Users.Public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersPublic<
  TData = Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersPublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Users.Public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersPublicQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Users.Public.get({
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

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
) {
  return ['Users', '/Users/{userId}', toValue(params)] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserIdMutationKey() {
  return ['Users', '/Users/{userId}', 'POST'] as const
}

export function getPostUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['Users', '/Users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).Authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdAuthenticateMutationOptions<TError, TOnMutateResult>(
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

export function getPostUsersUserIdConfigurationMutationKey() {
  return ['Users', '/Users/{userId}/Configuration', 'POST'] as const
}

export function getPostUsersUserIdConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).Configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdConfigurationMutationOptions<TError, TOnMutateResult>(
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

export function getPostUsersUserIdEasyPasswordMutationKey() {
  return ['Users', '/Users/{userId}/EasyPassword', 'POST'] as const
}

export function getPostUsersUserIdEasyPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).EasyPassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdEasyPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdEasyPasswordMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .FavoriteItems(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdFavoriteItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdFavoriteItemsItemIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0]>,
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
        .Users(toValue(params))
        .FavoriteItems(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdFavoriteItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdFavoriteItemsItemIdMutationOptions<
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

export function getUsersUserIdGroupingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
) {
  return ['Users', '/Users/{userId}/GroupingOptions', toValue(params)] as const
}

export function getUsersUserIdGroupingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['GroupingOptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdGroupingOptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .GroupingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdGroupingOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdGroupingOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['GroupingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdGroupingOptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .GroupingOptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Users',
    '/Users/{userId}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUsersUserIdImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Images(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUsersUserIdImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Images(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .Images(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdImagesImageTypeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .Images(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdImagesImageTypeMutationOptions<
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

export function getHeadUsersUserIdImagesImageTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Users',
    '/Users/{userId}/Images/{imageType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHeadUsersUserIdImagesImageTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadUsersUserIdImagesImageTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Images(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadUsersUserIdImagesImageType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadUsersUserIdImagesImageTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadUsersUserIdImagesImageTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Images(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Users',
    '/Users/{userId}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getUsersUserIdImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUsersUserIdImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUsersUserIdImagesImageTypeImageIndexQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadUsersUserIdImagesImageTypeImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Users',
    '/Users/{userId}/Images/{imageType}/{imageIndex}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHeadUsersUserIdImagesImageTypeImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadUsersUserIdImagesImageTypeImageIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadUsersUserIdImagesImageTypeImageIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadUsersUserIdImagesImageTypeImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadUsersUserIdImagesImageTypeImageIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Images(toValue(params2))(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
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
        .Users(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdImagesImageTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdImagesImageTypeIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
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
        .Users(toValue(params))
        .Images(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdImagesImageTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Images']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdImagesImageTypeIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items', toValue(params), keyArgs] as const
}

export function getUsersUserIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdItemsLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items/Latest', toValue(params), keyArgs] as const
}

export function getUsersUserIdItemsLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsLatestQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items.Latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsLatestQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items.Latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdItemsResumeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items/Resume', toValue(params), keyArgs] as const
}

export function getUsersUserIdItemsResumeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsResumeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items.Resume.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsResume<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsResumeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsResumeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items.Resume.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdItemsRootQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
) {
  return ['Users', '/Users/{userId}/Items/Root', toValue(params)] as const
}

export function getUsersUserIdItemsRootQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Root']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsRootQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items.Root.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsRootQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Root']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsRootQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items.Root.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdItemsItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
) {
  return ['Users', '/Users/{userId}/Items/{itemId}', toValue(params), toValue(params2)] as const
}

export function getUsersUserIdItemsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsItemIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsItemIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdItemsItemIdIntrosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
) {
  return [
    'Users',
    '/Users/{userId}/Items/{itemId}/Intros',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserIdItemsItemIdIntrosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsItemIdIntrosQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items(toValue(params2))
        .Intros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsItemIdIntros<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsItemIdIntrosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsItemIdIntrosQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items(toValue(params2))
          .Intros.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdItemsItemIdLocalTrailersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
) {
  return [
    'Users',
    '/Users/{userId}/Items/{itemId}/LocalTrailers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserIdItemsItemIdLocalTrailersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsItemIdLocalTrailersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items(toValue(params2))
        .LocalTrailers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsItemIdLocalTrailers<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsItemIdLocalTrailersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsItemIdLocalTrailersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items(toValue(params2))
          .LocalTrailers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .Items(toValue(params2))
        .Rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdItemsItemIdRating<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdItemsItemIdRatingMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .Items(toValue(params2))
        .Rating.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdItemsItemIdRating<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdItemsItemIdRatingMutationOptions<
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

export function getUsersUserIdItemsItemIdSpecialFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
) {
  return [
    'Users',
    '/Users/{userId}/Items/{itemId}/SpecialFeatures',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserIdItemsItemIdSpecialFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdItemsItemIdSpecialFeaturesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Items(toValue(params2))
        .SpecialFeatures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdItemsItemIdSpecialFeatures<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['Items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdItemsItemIdSpecialFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdItemsItemIdSpecialFeaturesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Items(toValue(params2))
          .SpecialFeatures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).Password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPasswordMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .PlayedItems(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPlayedItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPlayedItemsItemIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .PlayedItems(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdPlayedItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdPlayedItemsItemIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .PlayingItems(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPlayingItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPlayingItemsItemIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0]>,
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
      const { data, error } = await client
        .Users(toValue(params))
        .PlayingItems(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdPlayingItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdPlayingItemsItemIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0]>,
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
        .Users(toValue(params))
        .PlayingItems(toValue(params2))
        .Progress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPlayingItemsItemIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPlayingItemsItemIdProgressMutationOptions<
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

export function getPostUsersUserIdPolicyMutationKey() {
  return ['Users', '/Users/{userId}/Policy', 'POST'] as const
}

export function getPostUsersUserIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>) {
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
      const { data, error } = await client.Users(toValue(params)).Policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdPolicyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdSuggestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Suggestions', toValue(params), keyArgs] as const
}

export function getUsersUserIdSuggestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdSuggestionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Suggestions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdSuggestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdSuggestionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Suggestions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdViewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Views', toValue(params), keyArgs] as const
}

export function getUsersUserIdViewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdViewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Users(toValue(params))
        .Views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdViewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdViewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Users(toValue(params))
          .Views.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function useDeleteVideosActiveEncodings<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosActiveEncodingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostVideosMergeVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideosMergeVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideosItemIdAdditionalPartsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/AdditionalParts', toValue(params), keyArgs] as const
}

export function getVideosItemIdAdditionalPartsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosItemIdAdditionalPartsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        .AdditionalParts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdAdditionalParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosItemIdAdditionalPartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosItemIdAdditionalPartsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          .AdditionalParts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>) {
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
      const { data, error } = await client
        .Videos(toValue(params))
        .AlternateSources.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVideosItemIdAlternateSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosItemIdAlternateSourcesMutationOptions<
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

export function getPostVideosItemIdSubtitlesMutationKey() {
  return ['Videos', '/Videos/{itemId}/Subtitles', 'POST'] as const
}

export function getPostVideosItemIdSubtitlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>) {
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
      const { data, error } = await client.Videos(toValue(params)).Subtitles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideosItemIdSubtitles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideosItemIdSubtitlesMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>['Subtitles']>[0]>,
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
      const { data, error } = await client
        .Videos(toValue(params))
        .Subtitles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVideosItemIdSubtitlesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>['Subtitles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosItemIdSubtitlesIndexMutationOptions<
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

export function getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>['hls']>[0]>,
) {
  return [
    'Videos',
    '/Videos/{itemId}/hls/{playlistId}/stream.m3u8',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVideosItemIdHlsPlaylistIdStreamM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>['hls']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        .hls(toValue(params2))
        ['stream.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdHlsPlaylistIdStreamM3u8<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>['hls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosItemIdHlsPlaylistIdStreamM3u8QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          .hls(toValue(params2))
          ['stream.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosItemIdLiveM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/live.m3u8', toValue(params), keyArgs] as const
}

export function getVideosItemIdLiveM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosItemIdLiveM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        ['live.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdLiveM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosItemIdLiveM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosItemIdLiveM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          ['live.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosItemIdMainM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/main.m3u8', toValue(params), keyArgs] as const
}

export function getVideosItemIdMainM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosItemIdMainM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        ['main.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdMainM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosItemIdMainM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosItemIdMainM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          ['main.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosItemIdMasterM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/master.m3u8', toValue(params), keyArgs] as const
}

export function getVideosItemIdMasterM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosItemIdMasterM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        ['master.m3u8'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosItemIdMasterM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosItemIdMasterM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          ['master.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadVideosItemIdMasterM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/master.m3u8', toValue(params), keyArgs] as const
}

export function getHeadVideosItemIdMasterM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadVideosItemIdMasterM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        ['master.m3u8'].head({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadVideosItemIdMasterM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadVideosItemIdMasterM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadVideosItemIdMasterM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          ['master.m3u8'].head({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosItemIdStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/stream', toValue(params), keyArgs] as const
}

export function getVideosItemIdStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosItemIdStreamQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosItemIdStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosItemIdStreamQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          .stream.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadVideosItemIdStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/stream', toValue(params), keyArgs] as const
}

export function getHeadVideosItemIdStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadVideosItemIdStreamQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))
        .stream.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadVideosItemIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadVideosItemIdStreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadVideosItemIdStreamQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))
          .stream.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Videos',
    '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/subtitles.m3u8',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))(toValue(params2))
        .Subtitles(toValue(params3))
        ['subtitles.m3u8'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8QueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))(toValue(params2))
          .Subtitles(toValue(params3))
          ['subtitles.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>[0]
  >,
) {
  return [
    'Videos',
    '/Videos/{videoId}/{mediaSourceId}/Attachments/{index}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getVideosVideoIdMediaSourceIdAttachmentsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Videos(toValue(params))(toValue(params2))
        .Attachments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoIdMediaSourceIdAttachmentsIndex<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Videos>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVideosVideoIdMediaSourceIdAttachmentsIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Videos(toValue(params))(toValue(params2))
          .Attachments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getYearsQueryKey(options?: Parameters<typeof client.Years.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Years', '/Years', keyArgs] as const
}

export function getYearsQueryOptions(options?: Parameters<typeof client.Years.get>[0]) {
  return {
    queryKey: getYearsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Years.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useYears<
  TData = Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Years.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
          ReturnType<typeof getYearsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Years.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getYearsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Years.get({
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

export function getYearsYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Years>[0]>,
  options?: Parameters<ReturnType<typeof client.Years>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Years', '/Years/{year}', toValue(params), keyArgs] as const
}

export function getYearsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Years>[0]>,
  options?: Parameters<ReturnType<typeof client.Years>['get']>[0],
) {
  return {
    queryKey: computed(() => getYearsYearQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Years(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useYearsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Years>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getYearsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Years>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getYearsYearQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Years(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebConfigurationPageQueryKey(
  options?: Parameters<typeof client.web.ConfigurationPage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web', '/web/ConfigurationPage', keyArgs] as const
}

export function getWebConfigurationPageQueryOptions(
  options?: Parameters<typeof client.web.ConfigurationPage.get>[0],
) {
  return {
    queryKey: getWebConfigurationPageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.web.ConfigurationPage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebConfigurationPage<
  TData = Extract<
    Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebConfigurationPageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.web.ConfigurationPage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebConfigurationPageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.web.ConfigurationPage.get({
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

export function getWebConfigurationPagesQueryKey(
  options?: Parameters<typeof client.web.ConfigurationPages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web', '/web/ConfigurationPages', keyArgs] as const
}

export function getWebConfigurationPagesQueryOptions(
  options?: Parameters<typeof client.web.ConfigurationPages.get>[0],
) {
  return {
    queryKey: getWebConfigurationPagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.web.ConfigurationPages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebConfigurationPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebConfigurationPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.web.ConfigurationPages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebConfigurationPagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.web.ConfigurationPages.get({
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
