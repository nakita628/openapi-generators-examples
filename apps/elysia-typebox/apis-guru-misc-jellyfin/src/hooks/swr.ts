import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAlbumsIdInstantMixKey(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{id}/InstantMix', params, keyArgs] as const
}

export function useGetAlbumsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Albums>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlbumsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Albums(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlbumsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Albums>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Albums>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlbumsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Albums(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAlbumsItemIdSimilarKey(
  params: Parameters<typeof client.Albums>[0],
  options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Albums', '/Albums/{itemId}/Similar', params, keyArgs] as const
}

export function useGetAlbumsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Albums>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlbumsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Albums(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlbumsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Albums>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Albums>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlbumsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Albums>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Albums(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArtistsKey(options?: Parameters<typeof client.Artists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists', keyArgs] as const
}

export function useGetArtists<
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Artists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtists<
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Artists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Artists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArtistsAlbumArtistsKey(
  options?: Parameters<typeof client.Artists.AlbumArtists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/AlbumArtists', keyArgs] as const
}

export function useGetArtistsAlbumArtists<
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Artists.AlbumArtists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsAlbumArtistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists.AlbumArtists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtistsAlbumArtists<
  TError = Exclude<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Artists.AlbumArtists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsAlbumArtistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Artists.AlbumArtists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists.AlbumArtists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArtistsIdInstantMixKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{id}/InstantMix', params, keyArgs] as const
}

export function useGetArtistsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtistsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Artists>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArtistsItemIdSimilarKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{itemId}/Similar', params, keyArgs] as const
}

export function useGetArtistsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtistsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Artists>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArtistsNameKey(
  params: Parameters<typeof client.Artists>[0],
  options?: Parameters<ReturnType<typeof client.Artists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Artists', '/Artists/{name}', params, keyArgs] as const
}

export function useGetArtistsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Artists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtistsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Artists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Artists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Artists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Artists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArtistsNameImagesImageTypeImageIndexKey(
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

export function useGetArtistsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Artists(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtistsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtistsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Artists(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadArtistsNameImagesImageTypeImageIndexKey(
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

export function useHeadArtistsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadArtistsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Artists(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadArtistsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadArtistsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Artists>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Artists(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAudioItemIdHlsSegmentIdStreamAacKey(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
) {
  return ['Audio', '/Audio/{itemId}/hls/{segmentId}/stream.aac', params, params2] as const
}

export function useGetAudioItemIdHlsSegmentIdStreamAac<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdHlsSegmentIdStreamAacKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Audio(params)
          .hls(params2)
          ['stream.aac'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAudioItemIdHlsSegmentIdStreamAac<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdHlsSegmentIdStreamAacKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.aac']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Audio(params)
          .hls(params2)
          ['stream.aac'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAudioItemIdHlsSegmentIdStreamMp3Key(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
) {
  return ['Audio', '/Audio/{itemId}/hls/{segmentId}/stream.mp3', params, params2] as const
}

export function useGetAudioItemIdHlsSegmentIdStreamMp3<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdHlsSegmentIdStreamMp3Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Audio(params)
          .hls(params2)
          ['stream.mp3'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAudioItemIdHlsSegmentIdStreamMp3<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  params2: Parameters<ReturnType<typeof client.Audio>['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdHlsSegmentIdStreamMp3Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Audio>['hls']>['stream.mp3']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Audio(params)
          .hls(params2)
          ['stream.mp3'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAudioItemIdMainM3u8Key(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/main.m3u8', params, keyArgs] as const
}

export function useGetAudioItemIdMainM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdMainM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params)['main.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAudioItemIdMainM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['main.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdMainM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params)['main.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAudioItemIdMasterM3u8Key(
  params: Parameters<typeof client.Audio>[0],
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/master.m3u8', params, keyArgs] as const
}

export function useGetAudioItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params)['master.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAudioItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params)['master.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadAudioItemIdMasterM3u8Key(
  params: Parameters<typeof client.Audio>[0],
  options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/master.m3u8', params, keyArgs] as const
}

export function useHeadAudioItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadAudioItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params)['master.m3u8'].head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadAudioItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Audio>['master.m3u8']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadAudioItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params)['master.m3u8'].head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAudioItemIdStreamKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/stream', params, keyArgs] as const
}

export function useGetAudioItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAudioItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadAudioItemIdStreamKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/stream', params, keyArgs] as const
}

export function useHeadAudioItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadAudioItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).stream.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadAudioItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['stream']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadAudioItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).stream.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAudioItemIdUniversalKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/universal', params, keyArgs] as const
}

export function useGetAudioItemIdUniversal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdUniversalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).universal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAudioItemIdUniversal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAudioItemIdUniversalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).universal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadAudioItemIdUniversalKey(
  params: Parameters<typeof client.Audio>[0],
  options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Audio', '/Audio/{itemId}/universal', params, keyArgs] as const
}

export function useHeadAudioItemIdUniversal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadAudioItemIdUniversalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).universal.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadAudioItemIdUniversal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Audio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Audio>['universal']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadAudioItemIdUniversalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Audio>['universal']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Audio(params).universal.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthKeysKey() {
  return ['Auth', '/Auth/Keys'] as const
}

export function useGetAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Auth.Keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Auth.Keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Auth.Keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Auth.Keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Auth.Keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthKeysKey() {
  return ['Auth', '/Auth/Keys', 'POST'] as const
}

export function usePostAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Auth.Keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Auth.Keys.post>[0]
      options: Parameters<typeof client.Auth.Keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Auth.Keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Auth.Keys.post>[0]
        options: Parameters<typeof client.Auth.Keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Auth.Keys.post>[0]
            options: Parameters<typeof client.Auth.Keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Auth.Keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthKeysKeyKey() {
  return ['Auth', '/Auth/Keys/{key}', 'DELETE'] as const
}

export function useDeleteAuthKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Auth.Keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthKeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Auth.Keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Auth.Keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Auth.Keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthPasswordResetProvidersKey() {
  return ['Auth', '/Auth/PasswordResetProviders'] as const
}

export function useGetAuthPasswordResetProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Auth.PasswordResetProviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthPasswordResetProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Auth.PasswordResetProviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthPasswordResetProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Auth.PasswordResetProviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthPasswordResetProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Auth.PasswordResetProviders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Auth.PasswordResetProviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthProvidersKey() {
  return ['Auth', '/Auth/Providers'] as const
}

export function useGetAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Auth.Providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Auth.Providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.Auth.Providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Auth.Providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Auth.Providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Auth.Providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrandingConfigurationKey() {
  return ['Branding', '/Branding/Configuration'] as const
}

export function useGetBrandingConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Branding.Configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Branding.Configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrandingConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Branding.Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrandingConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Branding.Configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Branding.Configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrandingConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Branding.Configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Branding.Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrandingCssKey() {
  return ['Branding', '/Branding/Css'] as const
}

export function useGetBrandingCss<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Css.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Branding.Css.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBrandingCssKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Branding.Css.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrandingCss<
  TError = Exclude<Awaited<ReturnType<typeof client.Branding.Css.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Branding.Css.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBrandingCssKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Branding.Css.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Branding.Css.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrandingCssCssKey() {
  return ['Branding', '/Branding/Css.css'] as const
}

export function useGetBrandingCssCss<
  TError = Exclude<Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.Branding)['Css.css']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBrandingCssCssKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Branding['Css.css'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrandingCssCss<
  TError = Exclude<Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.Branding)['Css.css']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBrandingCssCssKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.Branding)['Css.css']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Branding['Css.css'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsKey(options?: Parameters<typeof client.Channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels', keyArgs] as const
}

export function useGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsFeaturesKey() {
  return ['Channels', '/Channels/Features'] as const
}

export function useGetChannelsFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Channels.Features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Channels.Features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChannelsFeaturesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Channels.Features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels.Features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Channels.Features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Channels.Features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChannelsFeaturesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Channels.Features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels.Features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsItemsLatestKey(
  options?: Parameters<typeof client.Channels.Items.Latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels/Items/Latest', keyArgs] as const
}

export function useGetChannelsItemsLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Channels.Items.Latest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsItemsLatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels.Items.Latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsItemsLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Channels.Items.Latest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsItemsLatestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Channels.Items.Latest.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels.Items.Latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsChannelIdFeaturesKey(params: Parameters<typeof client.Channels>[0]) {
  return ['Channels', '/Channels/{channelId}/Features', params] as const
}

export function useGetChannelsChannelIdFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Channels>['Features']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelIdFeaturesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels(params).Features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelIdFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Channels>['Features']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelIdFeaturesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels(params).Features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsChannelIdItemsKey(
  params: Parameters<typeof client.Channels>[0],
  options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Channels', '/Channels/{channelId}/Items', params, keyArgs] as const
}

export function useGetChannelsChannelIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels(params).Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Channels>['Items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Channels>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Channels(params).Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollectionsKey() {
  return ['Collections', '/Collections', 'POST'] as const
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.Collections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Collections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Collections.post>[0]
      options?: Parameters<typeof client.Collections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Collections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Collections.post>[0]
        options?: Parameters<typeof client.Collections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Collections.post>[0]
            options?: Parameters<typeof client.Collections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Collections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsCollectionIdItemsKey() {
  return ['Collections', '/Collections/{collectionId}/Items', 'POST'] as const
}

export function usePostCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[0]
        options: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsCollectionIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[0]
        options: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[0]
            options: Parameters<ReturnType<typeof client.Collections>['Items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Collections(params).Items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCollectionsCollectionIdItemsKey() {
  return ['Collections', '/Collections/{collectionId}/Items', 'DELETE'] as const
}

export function useDeleteCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[0]
        options: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCollectionsCollectionIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Collections>['Items']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[0]
        options: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[0]
            options: Parameters<ReturnType<typeof client.Collections>['Items']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Collections(params).Items.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesKey(options?: Parameters<typeof client.Devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices', keyArgs] as const
}

export function useGetDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDevicesKey() {
  return ['Devices', '/Devices', 'DELETE'] as const
}

export function useDeleteDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Devices.delete>[0]
      options: Parameters<typeof client.Devices.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Devices.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Devices.delete>[0]
        options: Parameters<typeof client.Devices.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Devices.delete>[0]
            options: Parameters<typeof client.Devices.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.Devices.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesInfoKey(options: Parameters<typeof client.Devices.Info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices/Info', keyArgs] as const
}

export function useGetDevicesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Devices.Info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Devices.Info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Devices.Info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Devices.Info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Devices.Info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesOptionsKey(options: Parameters<typeof client.Devices.Options.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Devices', '/Devices/Options', keyArgs] as const
}

export function useGetDevicesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Devices.Options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Devices.Options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Devices.Options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Devices.Options.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Devices.Options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDevicesOptionsKey() {
  return ['Devices', '/Devices/Options', 'POST'] as const
}

export function usePostDevicesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Devices.Options.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Devices.Options.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Devices.Options.post>[0]
      options: Parameters<typeof client.Devices.Options.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDevicesOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Devices.Options.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Devices.Options.post>[0]
        options: Parameters<typeof client.Devices.Options.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Devices.Options.post>[0]
            options: Parameters<typeof client.Devices.Options.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Devices.Options.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDisplayPreferencesDisplayPreferencesIdKey(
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

export function useGetDisplayPreferencesDisplayPreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.DisplayPreferences>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDisplayPreferencesDisplayPreferencesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.DisplayPreferences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDisplayPreferencesDisplayPreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.DisplayPreferences>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.DisplayPreferences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDisplayPreferencesDisplayPreferencesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.DisplayPreferences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDisplayPreferencesDisplayPreferencesIdKey() {
  return ['DisplayPreferences', '/DisplayPreferences/{displayPreferencesId}', 'POST'] as const
}

export function usePostDisplayPreferencesDisplayPreferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.DisplayPreferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[0]
        options: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisplayPreferencesDisplayPreferencesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.DisplayPreferences>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[0]
        options: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[0]
            options: Parameters<ReturnType<typeof client.DisplayPreferences>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.DisplayPreferences(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDlnaProfileInfosKey() {
  return ['Dlna', '/Dlna/ProfileInfos'] as const
}

export function useGetDlnaProfileInfos<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Dlna.ProfileInfos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDlnaProfileInfosKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.ProfileInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaProfileInfos<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Dlna.ProfileInfos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDlnaProfileInfosKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Dlna.ProfileInfos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.ProfileInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDlnaProfilesKey() {
  return ['Dlna', '/Dlna/Profiles', 'POST'] as const
}

export function usePostDlnaProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Dlna.Profiles.post>[0]
      options?: Parameters<typeof client.Dlna.Profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDlnaProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Dlna.Profiles.post>[0]
        options?: Parameters<typeof client.Dlna.Profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Dlna.Profiles.post>[0]
            options?: Parameters<typeof client.Dlna.Profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Dlna.Profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDlnaProfilesDefaultKey() {
  return ['Dlna', '/Dlna/Profiles/Default'] as const
}

export function useGetDlnaProfilesDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Dlna.Profiles.Default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaProfilesDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.Profiles.Default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaProfilesDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Dlna.Profiles.Default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaProfilesDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Dlna.Profiles.Default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.Profiles.Default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaProfilesProfileIdKey(params: Parameters<typeof client.Dlna.Profiles>[0]) {
  return ['Dlna', '/Dlna/Profiles/{profileId}', params] as const
}

export function useGetDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna.Profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaProfilesProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.Profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna.Profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaProfilesProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.Profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDlnaProfilesProfileIdKey() {
  return ['Dlna', '/Dlna/Profiles/{profileId}', 'POST'] as const
}

export function usePostDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna.Profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDlnaProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Dlna.Profiles(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDlnaProfilesProfileIdKey() {
  return ['Dlna', '/Dlna/Profiles/{profileId}', 'DELETE'] as const
}

export function useDeleteDlnaProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna.Profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDlnaProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.Profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Dlna.Profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Dlna.Profiles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDlnaIconsFileNameKey(params: Parameters<typeof client.Dlna.icons>[0]) {
  return ['Dlna', '/Dlna/icons/{fileName}', params] as const
}

export function useGetDlnaIconsFileName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Dlna.icons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna.icons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaIconsFileNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.icons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaIconsFileName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Dlna.icons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna.icons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaIconsFileNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna.icons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna.icons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdConnectionManagerKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager', params] as const
}

export function useGetDlnaServerIdConnectionManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdConnectionManagerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).ConnectionManager.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdConnectionManager<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdConnectionManagerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).ConnectionManager.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdConnectionManagerConnectionManagerKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/ConnectionManager', params] as const
}

export function useGetDlnaServerIdConnectionManagerConnectionManager<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdConnectionManagerConnectionManagerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ConnectionManager.ConnectionManager.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdConnectionManagerConnectionManager<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdConnectionManagerConnectionManagerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ConnectionManager.ConnectionManager.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdConnectionManagerConnectionManagerXmlKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml', params] as const
}

export function useGetDlnaServerIdConnectionManagerConnectionManagerXml<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdConnectionManagerConnectionManagerXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ConnectionManager['ConnectionManager.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdConnectionManagerConnectionManagerXml<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdConnectionManagerConnectionManagerXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ConnectionManager']['ConnectionManager.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ConnectionManager['ConnectionManager.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDlnaServerIdConnectionManagerControlKey() {
  return ['Dlna', '/Dlna/{serverId}/ConnectionManager/Control', 'POST'] as const
}

export function usePostDlnaServerIdConnectionManagerControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDlnaServerIdConnectionManagerControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Dlna>['ConnectionManager']['Control']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Dlna(params)
          .ConnectionManager.Control.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDlnaServerIdContentDirectoryKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory', params] as const
}

export function useGetDlnaServerIdContentDirectory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdContentDirectoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).ContentDirectory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdContentDirectory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdContentDirectoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).ContentDirectory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdContentDirectoryContentDirectoryKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/ContentDirectory', params] as const
}

export function useGetDlnaServerIdContentDirectoryContentDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdContentDirectoryContentDirectoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ContentDirectory.ContentDirectory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdContentDirectoryContentDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdContentDirectoryContentDirectoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ContentDirectory.ContentDirectory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdContentDirectoryContentDirectoryXmlKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml', params] as const
}

export function useGetDlnaServerIdContentDirectoryContentDirectoryXml<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdContentDirectoryContentDirectoryXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ContentDirectory['ContentDirectory.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdContentDirectoryContentDirectoryXml<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdContentDirectoryContentDirectoryXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Dlna>['ContentDirectory']['ContentDirectory.xml']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .ContentDirectory['ContentDirectory.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDlnaServerIdContentDirectoryControlKey() {
  return ['Dlna', '/Dlna/{serverId}/ContentDirectory/Control', 'POST'] as const
}

export function usePostDlnaServerIdContentDirectoryControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDlnaServerIdContentDirectoryControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Dlna>['ContentDirectory']['Control']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Dlna(params)
          .ContentDirectory.Control.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDlnaServerIdMediaReceiverRegistrarKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar', params] as const
}

export function useGetDlnaServerIdMediaReceiverRegistrar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdMediaReceiverRegistrarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).MediaReceiverRegistrar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdMediaReceiverRegistrar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdMediaReceiverRegistrarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).MediaReceiverRegistrar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDlnaServerIdMediaReceiverRegistrarControlKey() {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar/Control', 'POST'] as const
}

export function usePostDlnaServerIdMediaReceiverRegistrarControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDlnaServerIdMediaReceiverRegistrarControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['Control']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Dlna(params)
          .MediaReceiverRegistrar.Control.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar', params] as const
}

export function useGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .MediaReceiverRegistrar.MediaReceiverRegistrar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .MediaReceiverRegistrar.MediaReceiverRegistrar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlKey(
  params: Parameters<typeof client.Dlna>[0],
) {
  return [
    'Dlna',
    '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    params,
  ] as const
}

export function useGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .MediaReceiverRegistrar['MediaReceiverRegistrar.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.Dlna>['MediaReceiverRegistrar']['MediaReceiverRegistrar.xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Dlna(params)
          .MediaReceiverRegistrar['MediaReceiverRegistrar.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdDescriptionKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/description', params] as const
}

export function useGetDlnaServerIdDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['description']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).description.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['description']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).description.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdDescriptionXmlKey(params: Parameters<typeof client.Dlna>[0]) {
  return ['Dlna', '/Dlna/{serverId}/description.xml', params] as const
}

export function useGetDlnaServerIdDescriptionXml<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['description.xml']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdDescriptionXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params)['description.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdDescriptionXml<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Dlna>['description.xml']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdDescriptionXmlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Dlna>['description.xml']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params)['description.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDlnaServerIdIconsFileNameKey(
  params: Parameters<typeof client.Dlna>[0],
  params2: Parameters<ReturnType<typeof client.Dlna>['icons']>[0],
) {
  return ['Dlna', '/Dlna/{serverId}/icons/{fileName}', params, params2] as const
}

export function useGetDlnaServerIdIconsFileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  params2: Parameters<ReturnType<typeof client.Dlna>['icons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdIconsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).icons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDlnaServerIdIconsFileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Dlna>[0],
  params2: Parameters<ReturnType<typeof client.Dlna>['icons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDlnaServerIdIconsFileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Dlna>['icons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Dlna(params).icons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnvironmentDefaultDirectoryBrowserKey() {
  return ['Environment', '/Environment/DefaultDirectoryBrowser'] as const
}

export function useGetEnvironmentDefaultDirectoryBrowser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Environment.DefaultDirectoryBrowser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentDefaultDirectoryBrowserKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.DefaultDirectoryBrowser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentDefaultDirectoryBrowser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Environment.DefaultDirectoryBrowser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentDefaultDirectoryBrowserKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Environment.DefaultDirectoryBrowser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.DefaultDirectoryBrowser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnvironmentDirectoryContentsKey(
  options: Parameters<typeof client.Environment.DirectoryContents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Environment', '/Environment/DirectoryContents', keyArgs] as const
}

export function useGetEnvironmentDirectoryContents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Environment.DirectoryContents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentDirectoryContentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.DirectoryContents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentDirectoryContents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Environment.DirectoryContents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentDirectoryContentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Environment.DirectoryContents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.DirectoryContents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnvironmentDrivesKey() {
  return ['Environment', '/Environment/Drives'] as const
}

export function useGetEnvironmentDrives<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.Drives.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Environment.Drives.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Environment.Drives.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEnvironmentDrivesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Environment.Drives.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.Drives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentDrives<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.Drives.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Environment.Drives.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Environment.Drives.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEnvironmentDrivesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Environment.Drives.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.Drives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnvironmentNetworkSharesKey() {
  return ['Environment', '/Environment/NetworkShares'] as const
}

export function useGetEnvironmentNetworkShares<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Environment.NetworkShares.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentNetworkSharesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.NetworkShares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentNetworkShares<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Environment.NetworkShares.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentNetworkSharesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Environment.NetworkShares.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.NetworkShares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnvironmentParentPathKey(
  options: Parameters<typeof client.Environment.ParentPath.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Environment', '/Environment/ParentPath', keyArgs] as const
}

export function useGetEnvironmentParentPath<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Environment.ParentPath.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentParentPathKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.ParentPath.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentParentPath<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Environment.ParentPath.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Environment.ParentPath.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentParentPathKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Environment.ParentPath.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Environment.ParentPath.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnvironmentValidatePathKey() {
  return ['Environment', '/Environment/ValidatePath', 'POST'] as const
}

export function usePostEnvironmentValidatePath<
  TError = Exclude<Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Environment.ValidatePath.post>[0]
      options?: Parameters<typeof client.Environment.ValidatePath.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnvironmentValidatePathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Environment.ValidatePath.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Environment.ValidatePath.post>[0]
        options?: Parameters<typeof client.Environment.ValidatePath.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Environment.ValidatePath.post>[0]
            options?: Parameters<typeof client.Environment.ValidatePath.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Environment.ValidatePath.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFallbackFontFontsKey() {
  return ['FallbackFont', '/FallbackFont/Fonts'] as const
}

export function useGetFallbackFontFonts<
  TError = Exclude<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.FallbackFont.Fonts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFallbackFontFontsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.FallbackFont.Fonts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFallbackFontFonts<
  TError = Exclude<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.FallbackFont.Fonts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFallbackFontFontsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.FallbackFont.Fonts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.FallbackFont.Fonts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFallbackFontFontsNameKey(
  params: Parameters<typeof client.FallbackFont.Fonts>[0],
) {
  return ['FallbackFont', '/FallbackFont/Fonts/{name}', params] as const
}

export function useGetFallbackFontFontsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.FallbackFont.Fonts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.FallbackFont.Fonts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFallbackFontFontsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.FallbackFont.Fonts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFallbackFontFontsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.FallbackFont.Fonts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.FallbackFont.Fonts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFallbackFontFontsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.FallbackFont.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.FallbackFont.Fonts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenresKey(options?: Parameters<typeof client.Genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres', keyArgs] as const
}

export function useGetGenres<
  TError = Exclude<Awaited<ReturnType<typeof client.Genres.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Genres.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenres<
  TError = Exclude<Awaited<ReturnType<typeof client.Genres.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Genres.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Genres.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenresGenreNameKey(
  params: Parameters<typeof client.Genres>[0],
  options?: Parameters<ReturnType<typeof client.Genres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{genreName}', params, keyArgs] as const
}

export function useGetGenresGenreName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Genres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Genres>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresGenreNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenresGenreName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Genres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Genres>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresGenreNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Genres>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenresNameImagesImageTypeKey(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useGetGenresNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenresNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadGenresNameImagesImageTypeKey(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Genres', '/Genres/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useHeadGenresNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadGenresNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Genres>[0],
  params2: Parameters<ReturnType<typeof client.Genres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Genres(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenresNameImagesImageTypeImageIndexKey(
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

export function useGetGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Genres(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenresNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Genres(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadGenresNameImagesImageTypeImageIndexKey(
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

export function useHeadGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadGenresNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Genres(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadGenresNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Genres>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Genres(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetUtcTimeKey() {
  return ['GetUtcTime', '/GetUtcTime'] as const
}

export function useGetGetUtcTime<
  TError = Exclude<Awaited<ReturnType<typeof client.GetUtcTime.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GetUtcTime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetUtcTimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GetUtcTime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetUtcTime<
  TError = Exclude<Awaited<ReturnType<typeof client.GetUtcTime.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GetUtcTime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetUtcTimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.GetUtcTime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GetUtcTime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesGeneralKey() {
  return ['Images', '/Images/General'] as const
}

export function useGetImagesGeneral<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.General.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Images.General.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesGeneralKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.General.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesGeneral<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.General.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Images.General.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesGeneralKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Images.General.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.General.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesGeneralNameTypeKey(
  params: Parameters<typeof client.Images.General>[0],
  params2: Parameters<ReturnType<typeof client.Images.General>>[0],
) {
  return ['Images', '/Images/General/{name}/{type}', params, params2] as const
}

export function useGetImagesGeneralNameType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.General>[0],
  params2: Parameters<ReturnType<typeof client.Images.General>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.General>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesGeneralNameTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.General(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesGeneralNameType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.General>[0],
  params2: Parameters<ReturnType<typeof client.Images.General>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.General>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesGeneralNameTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.General>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.General(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesMediaInfoKey() {
  return ['Images', '/Images/MediaInfo'] as const
}

export function useGetImagesMediaInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Images.MediaInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesMediaInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.MediaInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesMediaInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Images.MediaInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesMediaInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Images.MediaInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.MediaInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesMediaInfoThemeNameKey(
  params: Parameters<typeof client.Images.MediaInfo>[0],
  params2: Parameters<ReturnType<typeof client.Images.MediaInfo>>[0],
) {
  return ['Images', '/Images/MediaInfo/{theme}/{name}', params, params2] as const
}

export function useGetImagesMediaInfoThemeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.MediaInfo>[0],
  params2: Parameters<ReturnType<typeof client.Images.MediaInfo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesMediaInfoThemeNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.MediaInfo(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesMediaInfoThemeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.MediaInfo>[0],
  params2: Parameters<ReturnType<typeof client.Images.MediaInfo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesMediaInfoThemeNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.MediaInfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.MediaInfo(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesRatingsKey() {
  return ['Images', '/Images/Ratings'] as const
}

export function useGetImagesRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Ratings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Images.Ratings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesRatingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Ratings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Images.Ratings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesRatingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Images.Ratings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesRatingsThemeNameKey(
  params: Parameters<typeof client.Images.Ratings>[0],
  params2: Parameters<ReturnType<typeof client.Images.Ratings>>[0],
) {
  return ['Images', '/Images/Ratings/{theme}/{name}', params, params2] as const
}

export function useGetImagesRatingsThemeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Ratings>[0],
  params2: Parameters<ReturnType<typeof client.Images.Ratings>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesRatingsThemeNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Ratings(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesRatingsThemeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Ratings>[0],
  params2: Parameters<ReturnType<typeof client.Images.Ratings>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesRatingsThemeNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Images.Ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Ratings(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesRemoteKey(options: Parameters<typeof client.Images.Remote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/Remote', keyArgs] as const
}

export function useGetImagesRemote<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Remote.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Images.Remote.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesRemoteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Remote.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesRemote<
  TError = Exclude<Awaited<ReturnType<typeof client.Images.Remote.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Images.Remote.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesRemoteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Images.Remote.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Remote.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsKey(options?: Parameters<typeof client.Items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items', keyArgs] as const
}

export function useGetItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetItemsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetItemsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteItemsKey() {
  return ['Items', '/Items', 'DELETE'] as const
}

export function useDeleteItems<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Items.delete>[0]
      options?: Parameters<typeof client.Items.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Items.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Items.delete>[0]
        options?: Parameters<typeof client.Items.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Items.delete>[0]
            options?: Parameters<typeof client.Items.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsCountsKey(options?: Parameters<typeof client.Items.Counts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Counts', keyArgs] as const
}

export function useGetItemsCounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Counts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.Counts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.Counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsCounts<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Counts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.Counts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Items.Counts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.Counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsFiltersKey(options?: Parameters<typeof client.Items.Filters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Filters', keyArgs] as const
}

export function useGetItemsFilters<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.Filters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsFiltersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.Filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsFilters<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.Filters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsFiltersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Items.Filters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.Filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsFilters2Key(options?: Parameters<typeof client.Items.Filters2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/Filters2', keyArgs] as const
}

export function useGetItemsFilters2<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.Filters2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsFilters2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.Filters2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsFilters2<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.Filters2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Items.Filters2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsFilters2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Items.Filters2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.Filters2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsRemoteSearchApplyItemIdKey() {
  return ['Items', '/Items/RemoteSearch/Apply/{itemId}', 'POST'] as const
}

export function usePostItemsRemoteSearchApplyItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items.RemoteSearch.Apply>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchApplyItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items.RemoteSearch.Apply>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.Apply(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchBookKey() {
  return ['Items', '/Items/RemoteSearch/Book', 'POST'] as const
}

export function usePostItemsRemoteSearchBook<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Book.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Book.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Book.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.Book.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.Book.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.Book.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Book.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.Book.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchBoxSetKey() {
  return ['Items', '/Items/RemoteSearch/BoxSet', 'POST'] as const
}

export function usePostItemsRemoteSearchBoxSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchBoxSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.BoxSet.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.BoxSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.BoxSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsRemoteSearchImageKey(
  options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/RemoteSearch/Image', keyArgs] as const
}

export function useGetItemsRemoteSearchImage<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsRemoteSearchImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.RemoteSearch.Image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsRemoteSearchImage<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Items.RemoteSearch.Image.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsRemoteSearchImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Image.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items.RemoteSearch.Image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsRemoteSearchMovieKey() {
  return ['Items', '/Items/RemoteSearch/Movie', 'POST'] as const
}

export function usePostItemsRemoteSearchMovie<
  TError = Exclude<Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Movie.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Movie.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchMovieKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Movie.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.Movie.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.Movie.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.Movie.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Movie.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.Movie.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchMusicAlbumKey() {
  return ['Items', '/Items/RemoteSearch/MusicAlbum', 'POST'] as const
}

export function usePostItemsRemoteSearchMusicAlbum<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchMusicAlbumKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicAlbum.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.MusicAlbum.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.MusicAlbum.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchMusicArtistKey() {
  return ['Items', '/Items/RemoteSearch/MusicArtist', 'POST'] as const
}

export function usePostItemsRemoteSearchMusicArtist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchMusicArtistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicArtist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.MusicArtist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.MusicArtist.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchMusicVideoKey() {
  return ['Items', '/Items/RemoteSearch/MusicVideo', 'POST'] as const
}

export function usePostItemsRemoteSearchMusicVideo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchMusicVideoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.MusicVideo.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.MusicVideo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.MusicVideo.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchPersonKey() {
  return ['Items', '/Items/RemoteSearch/Person', 'POST'] as const
}

export function usePostItemsRemoteSearchPerson<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Person.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Person.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchPersonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Person.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.Person.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.Person.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.Person.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Person.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.Person.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchSeriesKey() {
  return ['Items', '/Items/RemoteSearch/Series', 'POST'] as const
}

export function usePostItemsRemoteSearchSeries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Series.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Series.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Series.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.Series.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.Series.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.Series.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Series.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.Series.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsRemoteSearchTrailerKey() {
  return ['Items', '/Items/RemoteSearch/Trailer', 'POST'] as const
}

export function usePostItemsRemoteSearchTrailer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[0]
      options?: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsRemoteSearchTrailerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Items.RemoteSearch.Trailer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[0]
        options?: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[0]
            options?: Parameters<typeof client.Items.RemoteSearch.Trailer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items.RemoteSearch.Trailer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsIdInstantMixKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{id}/InstantMix', params, keyArgs] as const
}

export function useGetItemsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdKey() {
  return ['Items', '/Items/{itemId}', 'POST'] as const
}

export function usePostItemsItemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Items>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteItemsItemIdKey() {
  return ['Items', '/Items/{itemId}', 'DELETE'] as const
}

export function useDeleteItemsItemId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Items>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIdAncestorsKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Ancestors', params, keyArgs] as const
}

export function useGetItemsItemIdAncestors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdAncestorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Ancestors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdAncestors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Ancestors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdAncestorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Ancestors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdContentTypeKey() {
  return ['Items', '/Items/{itemId}/ContentType', 'POST'] as const
}

export function usePostItemsItemIdContentType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ContentType']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['ContentType']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).ContentType.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIdCriticReviewsKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/CriticReviews', params] as const
}

export function useGetItemsItemIdCriticReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['CriticReviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdCriticReviewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).CriticReviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdCriticReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['CriticReviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdCriticReviewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['CriticReviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).CriticReviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdDownloadKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/Download', params] as const
}

export function useGetItemsItemIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdExternalIdInfosKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/ExternalIdInfos', params] as const
}

export function useGetItemsItemIdExternalIdInfos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdExternalIdInfosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ExternalIdInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdExternalIdInfos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdExternalIdInfosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ExternalIdInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ExternalIdInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdFileKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/File', params] as const
}

export function useGetItemsItemIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['File']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).File.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['File']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['File']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).File.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdImagesKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/Images', params] as const
}

export function useGetItemsItemIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdImagesImageTypeKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useGetItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdImagesImageTypeKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}', 'POST'] as const
}

export function usePostItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdImagesImageTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteItemsItemIdImagesImageTypeKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}', 'DELETE'] as const
}

export function useDeleteItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemsItemIdImagesImageTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadItemsItemIdImagesImageTypeKey(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useHeadItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadItemsItemIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadItemsItemIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadItemsItemIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdImagesImageTypeImageIndexKey(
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

export function useGetItemsItemIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdImagesImageTypeImageIndexKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}/{imageIndex}', 'POST'] as const
}

export function usePostItemsItemIdImagesImageTypeImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdImagesImageTypeImageIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteItemsItemIdImagesImageTypeImageIndexKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}/{imageIndex}', 'DELETE'] as const
}

export function useDeleteItemsItemIdImagesImageTypeImageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemsItemIdImagesImageTypeImageIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadItemsItemIdImagesImageTypeImageIndexKey(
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

export function useHeadItemsItemIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadItemsItemIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadItemsItemIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadItemsItemIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdImagesImageTypeImageIndexIndexKey() {
  return ['Items', '/Items/{itemId}/Images/{imageType}/{imageIndex}/Index', 'POST'] as const
}

export function usePostItemsItemIdImagesImageTypeImageIndexIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Items>['Images']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdImagesImageTypeImageIndexIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Items>['Images']>>['Index']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)
          .Index.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountKey(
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

export function useGetItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountKey(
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
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)(params4)(params5)(params6)(params7)(params8)(params9)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountKey(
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
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)(params4)(params5)(params6)(params7)(params8)(params9)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountKey(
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

export function useHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountKey(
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
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)(params4)(params5)(params6)(params7)(params8)(params9)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountKey(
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
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .Images(params2)(params3)(params4)(params5)(params6)(params7)(params8)(params9)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdMetadataEditorKey(params: Parameters<typeof client.Items>[0]) {
  return ['Items', '/Items/{itemId}/MetadataEditor', params] as const
}

export function useGetItemsItemIdMetadataEditor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['MetadataEditor']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdMetadataEditorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).MetadataEditor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdMetadataEditor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['MetadataEditor']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdMetadataEditorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['MetadataEditor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).MetadataEditor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdPlaybackInfoKey(
  params: Parameters<typeof client.Items>[0],
  options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/PlaybackInfo', params, keyArgs] as const
}

export function useGetItemsItemIdPlaybackInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdPlaybackInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).PlaybackInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdPlaybackInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdPlaybackInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).PlaybackInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdPlaybackInfoKey() {
  return ['Items', '/Items/{itemId}/PlaybackInfo', 'POST'] as const
}

export function usePostItemsItemIdPlaybackInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdPlaybackInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['PlaybackInfo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['PlaybackInfo']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).PlaybackInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemsItemIdRefreshKey() {
  return ['Items', '/Items/{itemId}/Refresh', 'POST'] as const
}

export function usePostItemsItemIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Items>['Refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Items(params).Refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIdRemoteImagesKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/RemoteImages', params, keyArgs] as const
}

export function useGetItemsItemIdRemoteImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdRemoteImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).RemoteImages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdRemoteImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdRemoteImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).RemoteImages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdRemoteImagesDownloadKey() {
  return ['Items', '/Items/{itemId}/RemoteImages/Download', 'POST'] as const
}

export function usePostItemsItemIdRemoteImagesDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>[0]
        options: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdRemoteImagesDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>[0]
        options: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Download']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.Items>['RemoteImages']['Download']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.Items>['RemoteImages']['Download']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .RemoteImages.Download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIdRemoteImagesProvidersKey(
  params: Parameters<typeof client.Items>[0],
) {
  return ['Items', '/Items/{itemId}/RemoteImages/Providers', params] as const
}

export function useGetItemsItemIdRemoteImagesProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdRemoteImagesProvidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).RemoteImages.Providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdRemoteImagesProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdRemoteImagesProvidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['RemoteImages']['Providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).RemoteImages.Providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdRemoteSearchSubtitlesLanguageKey(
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

export function useGetItemsItemIdRemoteSearchSubtitlesLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdRemoteSearchSubtitlesLanguageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .RemoteSearch.Subtitles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdRemoteSearchSubtitlesLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdRemoteSearchSubtitlesLanguageKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Items(params)
          .RemoteSearch.Subtitles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdKey() {
  return ['Items', '/Items/{itemId}/RemoteSearch/Subtitles/{subtitleId}', 'POST'] as const
}

export function usePostItemsItemIdRemoteSearchSubtitlesSubtitleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  params2: Parameters<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemsItemIdRemoteSearchSubtitlesSubtitleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Items>['RemoteSearch']['Subtitles']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Items(params)
          .RemoteSearch.Subtitles(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemsItemIdSimilarKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/Similar', params, keyArgs] as const
}

export function useGetItemsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdThemeMediaKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeMedia', params, keyArgs] as const
}

export function useGetItemsItemIdThemeMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdThemeMediaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ThemeMedia.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdThemeMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ThemeMedia']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdThemeMediaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeMedia']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ThemeMedia.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdThemeSongsKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeSongs', params, keyArgs] as const
}

export function useGetItemsItemIdThemeSongs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdThemeSongsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ThemeSongs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdThemeSongs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ThemeSongs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdThemeSongsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeSongs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ThemeSongs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemsItemIdThemeVideosKey(
  params: Parameters<typeof client.Items>[0],
  options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Items', '/Items/{itemId}/ThemeVideos', params, keyArgs] as const
}

export function useGetItemsItemIdThemeVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdThemeVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ThemeVideos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemsItemIdThemeVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Items>['ThemeVideos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemsItemIdThemeVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Items>['ThemeVideos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Items(params).ThemeVideos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLibrariesAvailableOptionsKey(
  options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Libraries', '/Libraries/AvailableOptions', keyArgs] as const
}

export function useGetLibrariesAvailableOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibrariesAvailableOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Libraries.AvailableOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibrariesAvailableOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Libraries.AvailableOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibrariesAvailableOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Libraries.AvailableOptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Libraries.AvailableOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLibraryMediaUpdatedKey() {
  return ['Library', '/Library/Media/Updated', 'POST'] as const
}

export function usePostLibraryMediaUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Media.Updated.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.Media.Updated.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Library.Media.Updated.post>[0]
      options?: Parameters<typeof client.Library.Media.Updated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryMediaUpdatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.Media.Updated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Library.Media.Updated.post>[0]
        options?: Parameters<typeof client.Library.Media.Updated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Library.Media.Updated.post>[0]
            options?: Parameters<typeof client.Library.Media.Updated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.Media.Updated.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLibraryMediaFoldersKey(
  options?: Parameters<typeof client.Library.MediaFolders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Library', '/Library/MediaFolders', keyArgs] as const
}

export function useGetLibraryMediaFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.MediaFolders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibraryMediaFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.MediaFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibraryMediaFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.MediaFolders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibraryMediaFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Library.MediaFolders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.MediaFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLibraryMoviesAddedKey() {
  return ['Library', '/Library/Movies/Added', 'POST'] as const
}

export function usePostLibraryMoviesAdded<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Added.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.Movies.Added.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.Movies.Added.post>[0]
      options?: Parameters<typeof client.Library.Movies.Added.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryMoviesAddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.Movies.Added.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.Movies.Added.post>[0]
        options?: Parameters<typeof client.Library.Movies.Added.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.Movies.Added.post>[0]
            options?: Parameters<typeof client.Library.Movies.Added.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.Movies.Added.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibraryMoviesUpdatedKey() {
  return ['Library', '/Library/Movies/Updated', 'POST'] as const
}

export function usePostLibraryMoviesUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.Movies.Updated.post>[0]
      options?: Parameters<typeof client.Library.Movies.Updated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryMoviesUpdatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.Movies.Updated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.Movies.Updated.post>[0]
        options?: Parameters<typeof client.Library.Movies.Updated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.Movies.Updated.post>[0]
            options?: Parameters<typeof client.Library.Movies.Updated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.Movies.Updated.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLibraryPhysicalPathsKey() {
  return ['Library', '/Library/PhysicalPaths'] as const
}

export function useGetLibraryPhysicalPaths<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.PhysicalPaths.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibraryPhysicalPathsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.PhysicalPaths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibraryPhysicalPaths<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.PhysicalPaths.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibraryPhysicalPathsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Library.PhysicalPaths.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.PhysicalPaths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLibraryRefreshKey() {
  return ['Library', '/Library/Refresh'] as const
}

export function useGetLibraryRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.Refresh.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLibraryRefreshKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.Refresh.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibraryRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Refresh.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.Refresh.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLibraryRefreshKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Library.Refresh.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.Refresh.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLibrarySeriesAddedKey() {
  return ['Library', '/Library/Series/Added', 'POST'] as const
}

export function usePostLibrarySeriesAdded<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Added.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.Series.Added.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.Series.Added.post>[0]
      options?: Parameters<typeof client.Library.Series.Added.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibrarySeriesAddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.Series.Added.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.Series.Added.post>[0]
        options?: Parameters<typeof client.Library.Series.Added.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.Series.Added.post>[0]
            options?: Parameters<typeof client.Library.Series.Added.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.Series.Added.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibrarySeriesUpdatedKey() {
  return ['Library', '/Library/Series/Updated', 'POST'] as const
}

export function usePostLibrarySeriesUpdated<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.Series.Updated.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.Series.Updated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.Series.Updated.post>[0]
      options?: Parameters<typeof client.Library.Series.Updated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibrarySeriesUpdatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.Series.Updated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.Series.Updated.post>[0]
        options?: Parameters<typeof client.Library.Series.Updated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.Series.Updated.post>[0]
            options?: Parameters<typeof client.Library.Series.Updated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.Series.Updated.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLibraryVirtualFoldersKey() {
  return ['Library', '/Library/VirtualFolders'] as const
}

export function useGetLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.VirtualFolders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibraryVirtualFoldersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.VirtualFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Library.VirtualFolders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibraryVirtualFoldersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Library.VirtualFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLibraryVirtualFoldersKey() {
  return ['Library', '/Library/VirtualFolders', 'POST'] as const
}

export function usePostLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Library.VirtualFolders.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryVirtualFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Library.VirtualFolders.post>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Library.VirtualFolders.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLibraryVirtualFoldersKey() {
  return ['Library', '/Library/VirtualFolders', 'DELETE'] as const
}

export function useDeleteLibraryVirtualFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.VirtualFolders.delete>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLibraryVirtualFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.VirtualFolders.delete>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.VirtualFolders.delete>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibraryVirtualFoldersLibraryOptionsKey() {
  return ['Library', '/Library/VirtualFolders/LibraryOptions', 'POST'] as const
}

export function usePostLibraryVirtualFoldersLibraryOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryVirtualFoldersLibraryOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.LibraryOptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.LibraryOptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.LibraryOptions.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibraryVirtualFoldersNameKey() {
  return ['Library', '/Library/VirtualFolders/Name', 'POST'] as const
}

export function usePostLibraryVirtualFoldersName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.VirtualFolders.Name.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Name.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryVirtualFoldersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.Name.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.VirtualFolders.Name.post>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.Name.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.VirtualFolders.Name.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Name.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.Name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibraryVirtualFoldersPathsKey() {
  return ['Library', '/Library/VirtualFolders/Paths', 'POST'] as const
}

export function usePostLibraryVirtualFoldersPaths<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Library.VirtualFolders.Paths.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Paths.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryVirtualFoldersPathsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Library.VirtualFolders.Paths.post>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.Paths.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Library.VirtualFolders.Paths.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Paths.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.Paths.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLibraryVirtualFoldersPathsKey() {
  return ['Library', '/Library/VirtualFolders/Paths', 'DELETE'] as const
}

export function useDeleteLibraryVirtualFoldersPaths<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLibraryVirtualFoldersPathsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Paths.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.Paths.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibraryVirtualFoldersPathsUpdateKey() {
  return ['Library', '/Library/VirtualFolders/Paths/Update', 'POST'] as const
}

export function usePostLibraryVirtualFoldersPathsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[0]
      options?: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibraryVirtualFoldersPathsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Library.VirtualFolders.Paths.Update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[0]
        options?: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[0]
            options?: Parameters<typeof client.Library.VirtualFolders.Paths.Update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Library.VirtualFolders.Paths.Update.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLiveStreamsCloseKey() {
  return ['LiveStreams', '/LiveStreams/Close', 'POST'] as const
}

export function usePostLiveStreamsClose<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.LiveStreams.Close.post>[0]
      options: Parameters<typeof client.LiveStreams.Close.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveStreamsCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveStreams.Close.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.LiveStreams.Close.post>[0]
        options: Parameters<typeof client.LiveStreams.Close.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.LiveStreams.Close.post>[0]
            options: Parameters<typeof client.LiveStreams.Close.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveStreams.Close.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLiveStreamsOpenKey() {
  return ['LiveStreams', '/LiveStreams/Open', 'POST'] as const
}

export function usePostLiveStreamsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveStreams.Open.post>[0]
      options?: Parameters<typeof client.LiveStreams.Open.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveStreamsOpenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveStreams.Open.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveStreams.Open.post>[0]
        options?: Parameters<typeof client.LiveStreams.Open.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveStreams.Open.post>[0]
            options?: Parameters<typeof client.LiveStreams.Open.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveStreams.Open.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvChannelMappingOptionsKey(
  options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/ChannelMappingOptions', keyArgs] as const
}

export function useGetLiveTvChannelMappingOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvChannelMappingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.ChannelMappingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvChannelMappingOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ChannelMappingOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvChannelMappingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ChannelMappingOptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.ChannelMappingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvChannelMappingsKey() {
  return ['LiveTv', '/LiveTv/ChannelMappings', 'POST'] as const
}

export function usePostLiveTvChannelMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveTv.ChannelMappings.post>[0]
      options?: Parameters<typeof client.LiveTv.ChannelMappings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvChannelMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ChannelMappings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveTv.ChannelMappings.post>[0]
        options?: Parameters<typeof client.LiveTv.ChannelMappings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveTv.ChannelMappings.post>[0]
            options?: Parameters<typeof client.LiveTv.ChannelMappings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.ChannelMappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvChannelsKey(
  options?: Parameters<typeof client.LiveTv.Channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Channels', keyArgs] as const
}

export function useGetLiveTvChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvChannelsChannelIdKey(
  params: Parameters<typeof client.LiveTv.Channels>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Channels/{channelId}', params, keyArgs] as const
}

export function useGetLiveTvChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvChannelsChannelIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvChannelsChannelIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvGuideInfoKey() {
  return ['LiveTv', '/LiveTv/GuideInfo'] as const
}

export function useGetLiveTvGuideInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.GuideInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLiveTvGuideInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.GuideInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvGuideInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.GuideInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLiveTvGuideInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.GuideInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.GuideInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvInfoKey() {
  return ['LiveTv', '/LiveTv/Info'] as const
}

export function useGetLiveTvInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLiveTvInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLiveTvInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvListingProvidersKey() {
  return ['LiveTv', '/LiveTv/ListingProviders', 'POST'] as const
}

export function usePostLiveTvListingProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveTv.ListingProviders.post>[0]
      options?: Parameters<typeof client.LiveTv.ListingProviders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvListingProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveTv.ListingProviders.post>[0]
        options?: Parameters<typeof client.LiveTv.ListingProviders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveTv.ListingProviders.post>[0]
            options?: Parameters<typeof client.LiveTv.ListingProviders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.ListingProviders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLiveTvListingProvidersKey() {
  return ['LiveTv', '/LiveTv/ListingProviders', 'DELETE'] as const
}

export function useDeleteLiveTvListingProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.LiveTv.ListingProviders.delete>[0]
      options?: Parameters<typeof client.LiveTv.ListingProviders.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLiveTvListingProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.LiveTv.ListingProviders.delete>[0]
        options?: Parameters<typeof client.LiveTv.ListingProviders.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.LiveTv.ListingProviders.delete>[0]
            options?: Parameters<typeof client.LiveTv.ListingProviders.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.ListingProviders.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvListingProvidersDefaultKey() {
  return ['LiveTv', '/LiveTv/ListingProviders/Default'] as const
}

export function useGetLiveTvListingProvidersDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ListingProviders.Default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvListingProvidersDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.ListingProviders.Default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvListingProvidersDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ListingProviders.Default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvListingProvidersDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.ListingProviders.Default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvListingProvidersLineupsKey(
  options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/ListingProviders/Lineups', keyArgs] as const
}

export function useGetLiveTvListingProvidersLineups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvListingProvidersLineupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.ListingProviders.Lineups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvListingProvidersLineups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ListingProviders.Lineups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvListingProvidersLineupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.Lineups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.ListingProviders.Lineups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvListingProvidersSchedulesDirectCountriesKey() {
  return ['LiveTv', '/LiveTv/ListingProviders/SchedulesDirect/Countries'] as const
}

export function useGetLiveTvListingProvidersSchedulesDirectCountries<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvListingProvidersSchedulesDirectCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.LiveTv.ListingProviders.SchedulesDirect.Countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvListingProvidersSchedulesDirectCountries<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvListingProvidersSchedulesDirectCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.ListingProviders.SchedulesDirect.Countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.LiveTv.ListingProviders.SchedulesDirect.Countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvLiveRecordingsRecordingIdStreamKey(
  params: Parameters<typeof client.LiveTv.LiveRecordings>[0],
) {
  return ['LiveTv', '/LiveTv/LiveRecordings/{recordingId}/stream', params] as const
}

export function useGetLiveTvLiveRecordingsRecordingIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.LiveRecordings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvLiveRecordingsRecordingIdStreamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.LiveRecordings(params).stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvLiveRecordingsRecordingIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.LiveRecordings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvLiveRecordingsRecordingIdStreamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.LiveRecordings>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.LiveRecordings(params).stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvProgramsKey(
  options?: Parameters<typeof client.LiveTv.Programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs', keyArgs] as const
}

export function useGetLiveTvPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvProgramsKey() {
  return ['LiveTv', '/LiveTv/Programs', 'POST'] as const
}

export function usePostLiveTvPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveTv.Programs.post>[0]
      options?: Parameters<typeof client.LiveTv.Programs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvProgramsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Programs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveTv.Programs.post>[0]
        options?: Parameters<typeof client.LiveTv.Programs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveTv.Programs.post>[0]
            options?: Parameters<typeof client.LiveTv.Programs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.Programs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvProgramsRecommendedKey(
  options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs/Recommended', keyArgs] as const
}

export function useGetLiveTvProgramsRecommended<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvProgramsRecommendedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Programs.Recommended.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvProgramsRecommended<
  TError = Exclude<
    Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Programs.Recommended.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvProgramsRecommendedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Programs.Recommended.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Programs.Recommended.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvProgramsProgramIdKey(
  params: Parameters<typeof client.LiveTv.Programs>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Programs/{programId}', params, keyArgs] as const
}

export function useGetLiveTvProgramsProgramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvProgramsProgramIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvProgramsProgramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvProgramsProgramIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvRecordingsKey(
  options?: Parameters<typeof client.LiveTv.Recordings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings', keyArgs] as const
}

export function useGetLiveTvRecordings<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvRecordings<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Recordings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvRecordingsFoldersKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Folders', keyArgs] as const
}

export function useGetLiveTvRecordingsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvRecordingsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.Folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Recordings.Folders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvRecordingsGroupsKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Groups', keyArgs] as const
}

export function useGetLiveTvRecordingsGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvRecordingsGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.Groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Recordings.Groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvRecordingsGroupsGroupIdKey(
  params: Parameters<typeof client.LiveTv.Recordings.Groups>[0],
) {
  return ['LiveTv', '/LiveTv/Recordings/Groups/{groupId}', params] as const
}

export function useGetLiveTvRecordingsGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings.Groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvRecordingsGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings.Groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvRecordingsSeriesKey(
  options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/Series', keyArgs] as const
}

export function useGetLiveTvRecordingsSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsSeriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvRecordingsSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Recordings.Series.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsSeriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Recordings.Series.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings.Series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvRecordingsRecordingIdKey(
  params: Parameters<typeof client.LiveTv.Recordings>[0],
  options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Recordings/{recordingId}', params, keyArgs] as const
}

export function useGetLiveTvRecordingsRecordingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsRecordingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvRecordingsRecordingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvRecordingsRecordingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Recordings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLiveTvRecordingsRecordingIdKey() {
  return ['LiveTv', '/LiveTv/Recordings/{recordingId}', 'DELETE'] as const
}

export function useDeleteLiveTvRecordingsRecordingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Recordings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLiveTvRecordingsRecordingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Recordings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Recordings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.Recordings(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvSeriesTimersKey(
  options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/SeriesTimers', keyArgs] as const
}

export function useGetLiveTvSeriesTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvSeriesTimersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.SeriesTimers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvSeriesTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.SeriesTimers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvSeriesTimersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.SeriesTimers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvSeriesTimersKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers', 'POST'] as const
}

export function usePostLiveTvSeriesTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveTv.SeriesTimers.post>[0]
      options?: Parameters<typeof client.LiveTv.SeriesTimers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvSeriesTimersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveTv.SeriesTimers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveTv.SeriesTimers.post>[0]
        options?: Parameters<typeof client.LiveTv.SeriesTimers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveTv.SeriesTimers.post>[0]
            options?: Parameters<typeof client.LiveTv.SeriesTimers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.SeriesTimers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvSeriesTimersTimerIdKey(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
) {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', params] as const
}

export function useGetLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvSeriesTimersTimerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.SeriesTimers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvSeriesTimersTimerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.SeriesTimers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvSeriesTimersTimerIdKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', 'POST'] as const
}

export function usePostLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvSeriesTimersTimerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.SeriesTimers(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLiveTvSeriesTimersTimerIdKey() {
  return ['LiveTv', '/LiveTv/SeriesTimers/{timerId}', 'DELETE'] as const
}

export function useDeleteLiveTvSeriesTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.SeriesTimers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLiveTvSeriesTimersTimerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.SeriesTimers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.SeriesTimers(params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvTimersKey(options?: Parameters<typeof client.LiveTv.Timers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Timers', keyArgs] as const
}

export function useGetLiveTvTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Timers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTimersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Timers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Timers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTimersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Timers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvTimersKey() {
  return ['LiveTv', '/LiveTv/Timers', 'POST'] as const
}

export function usePostLiveTvTimers<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveTv.Timers.post>[0]
      options?: Parameters<typeof client.LiveTv.Timers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvTimersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveTv.Timers.post>[0]
        options?: Parameters<typeof client.LiveTv.Timers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveTv.Timers.post>[0]
            options?: Parameters<typeof client.LiveTv.Timers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.Timers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvTimersDefaultsKey(
  options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Timers/Defaults', keyArgs] as const
}

export function useGetLiveTvTimersDefaults<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTimersDefaultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Timers.Defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvTimersDefaults<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Timers.Defaults.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTimersDefaultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Timers.Defaults.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Timers.Defaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvTimersTimerIdKey(params: Parameters<typeof client.LiveTv.Timers>[0]) {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', params] as const
}

export function useGetLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Timers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTimersTimerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Timers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Timers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTimersTimerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Timers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvTimersTimerIdKey() {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', 'POST'] as const
}

export function usePostLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Timers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvTimersTimerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.Timers(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLiveTvTimersTimerIdKey() {
  return ['LiveTv', '/LiveTv/Timers/{timerId}', 'DELETE'] as const
}

export function useDeleteLiveTvTimersTimerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Timers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLiveTvTimersTimerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Timers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Timers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.Timers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLiveTvTunerHostsKey() {
  return ['LiveTv', '/LiveTv/TunerHosts', 'POST'] as const
}

export function usePostLiveTvTunerHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.LiveTv.TunerHosts.post>[0]
      options?: Parameters<typeof client.LiveTv.TunerHosts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvTunerHostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.LiveTv.TunerHosts.post>[0]
        options?: Parameters<typeof client.LiveTv.TunerHosts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.LiveTv.TunerHosts.post>[0]
            options?: Parameters<typeof client.LiveTv.TunerHosts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.TunerHosts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLiveTvTunerHostsKey() {
  return ['LiveTv', '/LiveTv/TunerHosts', 'DELETE'] as const
}

export function useDeleteLiveTvTunerHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.LiveTv.TunerHosts.delete>[0]
      options?: Parameters<typeof client.LiveTv.TunerHosts.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLiveTvTunerHostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.LiveTv.TunerHosts.delete>[0]
        options?: Parameters<typeof client.LiveTv.TunerHosts.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.LiveTv.TunerHosts.delete>[0]
            options?: Parameters<typeof client.LiveTv.TunerHosts.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.TunerHosts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiveTvTunerHostsTypesKey() {
  return ['LiveTv', '/LiveTv/TunerHosts/Types'] as const
}

export function useGetLiveTvTunerHostsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.TunerHosts.Types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTunerHostsTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.TunerHosts.Types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvTunerHostsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.TunerHosts.Types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTunerHostsTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.TunerHosts.Types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.TunerHosts.Types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvTunersDiscoverKey(
  options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Tuners/Discover', keyArgs] as const
}

export function useGetLiveTvTunersDiscover<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTunersDiscoverKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Tuners.Discover.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvTunersDiscover<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Tuners.Discover.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTunersDiscoverKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Tuners.Discover.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Tuners.Discover.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLiveTvTunersDiscvoverKey(
  options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LiveTv', '/LiveTv/Tuners/Discvover', keyArgs] as const
}

export function useGetLiveTvTunersDiscvover<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTunersDiscvoverKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Tuners.Discvover.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiveTvTunersDiscvover<
  TError = Exclude<Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.LiveTv.Tuners.Discvover.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiveTvTunersDiscvoverKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.LiveTv.Tuners.Discvover.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.LiveTv.Tuners.Discvover.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLiveTvTunersTunerIdResetKey() {
  return ['LiveTv', '/LiveTv/Tuners/{tunerId}/Reset', 'POST'] as const
}

export function usePostLiveTvTunersTunerIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LiveTv.Tuners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiveTvTunersTunerIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.LiveTv.Tuners>['Reset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.LiveTv.Tuners(params).Reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLocalizationCountriesKey() {
  return ['Localization', '/Localization/Countries'] as const
}

export function useGetLocalizationCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Localization.Countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.Countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Localization.Countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.Countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocalizationCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Localization.Countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.Countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Localization.Countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.Countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocalizationCulturesKey() {
  return ['Localization', '/Localization/Cultures'] as const
}

export function useGetLocalizationCultures<
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Cultures.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Localization.Cultures.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.Cultures.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationCulturesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.Cultures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocalizationCultures<
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Cultures.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Localization.Cultures.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.Cultures.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationCulturesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Localization.Cultures.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.Cultures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocalizationOptionsKey() {
  return ['Localization', '/Localization/Options'] as const
}

export function useGetLocalizationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Options.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Localization.Options.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.Options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationOptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Localization.Options.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.Options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocalizationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Localization.Options.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Localization.Options.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.Options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationOptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Localization.Options.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.Options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocalizationParentalRatingsKey() {
  return ['Localization', '/Localization/ParentalRatings'] as const
}

export function useGetLocalizationParentalRatings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.ParentalRatings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationParentalRatingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.ParentalRatings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocalizationParentalRatings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Localization.ParentalRatings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocalizationParentalRatingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Localization.ParentalRatings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Localization.ParentalRatings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesRecommendationsKey(
  options?: Parameters<typeof client.Movies.Recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Movies', '/Movies/Recommendations', keyArgs] as const
}

export function useGetMoviesRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Movies.Recommendations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesRecommendationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Movies.Recommendations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Movies.Recommendations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Movies.Recommendations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesRecommendationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Movies.Recommendations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Movies.Recommendations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesItemIdSimilarKey(
  params: Parameters<typeof client.Movies>[0],
  options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Movies', '/Movies/{itemId}/Similar', params, keyArgs] as const
}

export function useGetMoviesItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Movies(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Movies>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Movies>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Movies(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMusicGenresKey(options?: Parameters<typeof client.MusicGenres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres', keyArgs] as const
}

export function useGetMusicGenres<
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.MusicGenres.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMusicGenres<
  TError = Exclude<Awaited<ReturnType<typeof client.MusicGenres.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.MusicGenres.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.MusicGenres.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMusicGenresGenreNameKey(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{genreName}', params, keyArgs] as const
}

export function useGetMusicGenresGenreName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresGenreNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMusicGenresGenreName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.MusicGenres>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresGenreNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMusicGenresIdInstantMixKey(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{id}/InstantMix', params, keyArgs] as const
}

export function useGetMusicGenresIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMusicGenresIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMusicGenresNameImagesImageTypeKey(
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

export function useGetMusicGenresNameImagesImageType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMusicGenresNameImagesImageType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadMusicGenresNameImagesImageTypeKey(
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

export function useHeadMusicGenresNameImagesImageType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadMusicGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadMusicGenresNameImagesImageType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  params2: Parameters<ReturnType<typeof client.MusicGenres>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadMusicGenresNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMusicGenresNameImagesImageTypeImageIndexKey(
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

export function useGetMusicGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .MusicGenres(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMusicGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .MusicGenres(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadMusicGenresNameImagesImageTypeImageIndexKey(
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

export function useHeadMusicGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadMusicGenresNameImagesImageTypeImageIndexKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .MusicGenres(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadMusicGenresNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadMusicGenresNameImagesImageTypeImageIndexKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.MusicGenres>['Images']>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .MusicGenres(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMusicGenresNameInstantMixKey(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['MusicGenres', '/MusicGenres/{name}/InstantMix', params, keyArgs] as const
}

export function useGetMusicGenresNameInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresNameInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMusicGenresNameInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.MusicGenres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMusicGenresNameInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.MusicGenres>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.MusicGenres(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsAdminKey() {
  return ['Notifications', '/Notifications/Admin', 'POST'] as const
}

export function usePostNotificationsAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Admin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Notifications.Admin.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Notifications.Admin.post>[0]
      options?: Parameters<typeof client.Notifications.Admin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Notifications.Admin.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Notifications.Admin.post>[0]
        options?: Parameters<typeof client.Notifications.Admin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Notifications.Admin.post>[0]
            options?: Parameters<typeof client.Notifications.Admin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Notifications.Admin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsServicesKey() {
  return ['Notifications', '/Notifications/Services'] as const
}

export function useGetNotificationsServices<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Notifications.Services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Notifications.Services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsServicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Notifications.Services.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications.Services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsServices<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Notifications.Services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Notifications.Services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsServicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Notifications.Services.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications.Services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsTypesKey() {
  return ['Notifications', '/Notifications/Types'] as const
}

export function useGetNotificationsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Notifications.Types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Notifications.Types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNotificationsTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Notifications.Types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications.Types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Notifications.Types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Notifications.Types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Notifications.Types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNotificationsTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Notifications.Types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications.Types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsUserIdKey(params: Parameters<typeof client.Notifications>[0]) {
  return ['Notifications', '/Notifications/{userId}', params] as const
}

export function useGetNotificationsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Notifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Notifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsUserIdReadKey() {
  return ['Notifications', '/Notifications/{userId}/Read', 'POST'] as const
}

export function usePostNotificationsUserIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsUserIdReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Notifications>['Read']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Notifications(params).Read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsUserIdSummaryKey(
  params: Parameters<typeof client.Notifications>[0],
) {
  return ['Notifications', '/Notifications/{userId}/Summary', params] as const
}

export function useGetNotificationsUserIdSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Notifications>['Summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsUserIdSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications(params).Summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsUserIdSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Notifications>['Summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsUserIdSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Summary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Notifications(params).Summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsUserIdUnreadKey() {
  return ['Notifications', '/Notifications/{userId}/Unread', 'POST'] as const
}

export function usePostNotificationsUserIdUnread<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsUserIdUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Notifications>['Unread']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Notifications>['Unread']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Notifications(params)
          .Unread.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPackagesKey() {
  return ['Packages', '/Packages'] as const
}

export function useGetPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.Packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPackagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.Packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPackagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPackagesInstalledNameKey() {
  return ['Packages', '/Packages/Installed/{name}', 'POST'] as const
}

export function usePostPackagesInstalledName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Packages.Installed>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPackagesInstalledNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages.Installed>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Packages.Installed>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Packages.Installed(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePackagesInstallingPackageIdKey() {
  return ['Packages', '/Packages/Installing/{packageId}', 'DELETE'] as const
}

export function useDeletePackagesInstallingPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Packages.Installing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePackagesInstallingPackageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages.Installing>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Packages.Installing>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Packages.Installing(params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPackagesNameKey(
  params: Parameters<typeof client.Packages>[0],
  options?: Parameters<ReturnType<typeof client.Packages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Packages', '/Packages/{name}', params, keyArgs] as const
}

export function useGetPackagesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPackagesNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPackagesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPackagesNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPersonsKey(options?: Parameters<typeof client.Persons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons', keyArgs] as const
}

export function useGetPersons<
  TError = Exclude<Awaited<ReturnType<typeof client.Persons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Persons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPersons<
  TError = Exclude<Awaited<ReturnType<typeof client.Persons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Persons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Persons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPersonsNameKey(
  params: Parameters<typeof client.Persons>[0],
  options?: Parameters<ReturnType<typeof client.Persons>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}', params, keyArgs] as const
}

export function useGetPersonsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Persons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPersonsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Persons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Persons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Persons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPersonsNameImagesImageTypeKey(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useGetPersonsNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPersonsNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadPersonsNameImagesImageTypeKey(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Persons', '/Persons/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useHeadPersonsNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadPersonsNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadPersonsNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Persons>[0],
  params2: Parameters<ReturnType<typeof client.Persons>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadPersonsNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Persons(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPersonsNameImagesImageTypeImageIndexKey(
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

export function useGetPersonsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Persons(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPersonsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPersonsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Persons(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadPersonsNameImagesImageTypeImageIndexKey(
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

export function useHeadPersonsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadPersonsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Persons(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadPersonsNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadPersonsNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Persons>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Persons(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPlaybackBitrateTestKey(
  options?: Parameters<typeof client.Playback.BitrateTest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playback', '/Playback/BitrateTest', keyArgs] as const
}

export function useGetPlaybackBitrateTest<
  TError = Exclude<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Playback.BitrateTest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaybackBitrateTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Playback.BitrateTest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlaybackBitrateTest<
  TError = Exclude<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Playback.BitrateTest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaybackBitrateTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Playback.BitrateTest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Playback.BitrateTest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlaylistsKey() {
  return ['Playlists', '/Playlists', 'POST'] as const
}

export function usePostPlaylists<
  TError = Exclude<Awaited<ReturnType<typeof client.Playlists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Playlists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Playlists.post>[0]
      options?: Parameters<typeof client.Playlists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlaylistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Playlists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Playlists.post>[0]
        options?: Parameters<typeof client.Playlists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Playlists.post>[0]
            options?: Parameters<typeof client.Playlists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Playlists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlaylistsIdInstantMixKey(
  params: Parameters<typeof client.Playlists>[0],
  options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{id}/InstantMix', params, keyArgs] as const
}

export function useGetPlaylistsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaylistsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Playlists(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlaylistsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Playlists>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaylistsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Playlists(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPlaylistsPlaylistIdItemsKey(
  params: Parameters<typeof client.Playlists>[0],
  options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Playlists', '/Playlists/{playlistId}/Items', params, keyArgs] as const
}

export function useGetPlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaylistsPlaylistIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Playlists(params).Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Playlists>['Items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaylistsPlaylistIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Playlists(params).Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlaylistsPlaylistIdItemsKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items', 'POST'] as const
}

export function usePostPlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlaylistsPlaylistIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Playlists>['Items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Playlists(params).Items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlaylistsPlaylistIdItemsKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items', 'DELETE'] as const
}

export function useDeletePlaylistsPlaylistIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Playlists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlaylistsPlaylistIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Playlists>['Items']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Playlists>['Items']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Playlists(params).Items.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexKey() {
  return ['Playlists', '/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}', 'POST'] as const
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
>(
  params: Parameters<typeof client.Playlists>[0],
  params2: Parameters<ReturnType<typeof client.Playlists>['Items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlaylistsPlaylistIdItemsItemIdMoveNewIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Playlists>['Items']>['Move']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Playlists(params)
          .Items(params2)
          .Move(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPluginsKey() {
  return ['Plugins', '/Plugins'] as const
}

export function useGetPlugins<
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPluginsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlugins<
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPluginsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPluginsSecurityInfoKey() {
  return ['Plugins', '/Plugins/SecurityInfo', 'POST'] as const
}

export function usePostPluginsSecurityInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Plugins.SecurityInfo.post>[0]
      options?: Parameters<typeof client.Plugins.SecurityInfo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsSecurityInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Plugins.SecurityInfo.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Plugins.SecurityInfo.post>[0]
        options?: Parameters<typeof client.Plugins.SecurityInfo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Plugins.SecurityInfo.post>[0]
            options?: Parameters<typeof client.Plugins.SecurityInfo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Plugins.SecurityInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePluginsPluginIdKey() {
  return ['Plugins', '/Plugins/{pluginId}', 'DELETE'] as const
}

export function useDeletePluginsPluginId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.Plugins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Plugins>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Plugins>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePluginsPluginIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Plugins>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Plugins>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Plugins>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Plugins>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Plugins(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPluginsPluginIdConfigurationKey(
  params: Parameters<typeof client.Plugins>[0],
) {
  return ['Plugins', '/Plugins/{pluginId}/Configuration', params] as const
}

export function useGetPluginsPluginIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsPluginIdConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Plugins(params).Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPluginsPluginIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsPluginIdConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Plugins(params).Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPluginsPluginIdConfigurationKey() {
  return ['Plugins', '/Plugins/{pluginId}/Configuration', 'POST'] as const
}

export function usePostPluginsPluginIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsPluginIdConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Plugins>['Configuration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Plugins(params)
          .Configuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPluginsPluginIdManifestKey() {
  return ['Plugins', '/Plugins/{pluginId}/Manifest', 'POST'] as const
}

export function usePostPluginsPluginIdManifest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsPluginIdManifestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Plugins>['Manifest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Plugins>['Manifest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Plugins(params).Manifest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePluginsPluginIdVersionKey() {
  return ['Plugins', '/Plugins/{pluginId}/{version}', 'DELETE'] as const
}

export function useDeletePluginsPluginIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePluginsPluginIdVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Plugins(params)(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPluginsPluginIdVersionDisableKey() {
  return ['Plugins', '/Plugins/{pluginId}/{version}/Disable', 'POST'] as const
}

export function usePostPluginsPluginIdVersionDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsPluginIdVersionDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Plugins>>['Disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Plugins(params)(params2)
          .Disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPluginsPluginIdVersionEnableKey() {
  return ['Plugins', '/Plugins/{pluginId}/{version}/Enable', 'POST'] as const
}

export function usePostPluginsPluginIdVersionEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsPluginIdVersionEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Plugins(params)(params2)
          .Enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPluginsPluginIdVersionImageKey(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
) {
  return ['Plugins', '/Plugins/{pluginId}/{version}/Image', params, params2] as const
}

export function useGetPluginsPluginIdVersionImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsPluginIdVersionImageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Plugins(params)(params2).Image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPluginsPluginIdVersionImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Plugins>[0],
  params2: Parameters<ReturnType<typeof client.Plugins>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsPluginIdVersionImageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Plugins>>['Image']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Plugins(params)(params2).Image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersSubtitlesSubtitlesIdKey(
  params: Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
) {
  return ['Providers', '/Providers/Subtitles/Subtitles/{id}', params] as const
}

export function useGetProvidersSubtitlesSubtitlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersSubtitlesSubtitlesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Providers.Subtitles.Subtitles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersSubtitlesSubtitlesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Providers.Subtitles.Subtitles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersSubtitlesSubtitlesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Providers.Subtitles.Subtitles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Providers.Subtitles.Subtitles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuickConnectActivateKey() {
  return ['QuickConnect', '/QuickConnect/Activate', 'POST'] as const
}

export function usePostQuickConnectActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.QuickConnect.Activate.post>[0]
      options?: Parameters<typeof client.QuickConnect.Activate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuickConnectActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.QuickConnect.Activate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.QuickConnect.Activate.post>[0]
        options?: Parameters<typeof client.QuickConnect.Activate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.QuickConnect.Activate.post>[0]
            options?: Parameters<typeof client.QuickConnect.Activate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.QuickConnect.Activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuickConnectAuthorizeKey() {
  return ['QuickConnect', '/QuickConnect/Authorize', 'POST'] as const
}

export function usePostQuickConnectAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.QuickConnect.Authorize.post>[0]
      options: Parameters<typeof client.QuickConnect.Authorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuickConnectAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.QuickConnect.Authorize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.QuickConnect.Authorize.post>[0]
        options: Parameters<typeof client.QuickConnect.Authorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.QuickConnect.Authorize.post>[0]
            options: Parameters<typeof client.QuickConnect.Authorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.QuickConnect.Authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuickConnectAvailableKey() {
  return ['QuickConnect', '/QuickConnect/Available', 'POST'] as const
}

export function usePostQuickConnectAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Available.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.QuickConnect.Available.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.QuickConnect.Available.post>[0]
      options?: Parameters<typeof client.QuickConnect.Available.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuickConnectAvailableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.QuickConnect.Available.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.QuickConnect.Available.post>[0]
        options?: Parameters<typeof client.QuickConnect.Available.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.QuickConnect.Available.post>[0]
            options?: Parameters<typeof client.QuickConnect.Available.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.QuickConnect.Available.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuickConnectConnectKey(
  options: Parameters<typeof client.QuickConnect.Connect.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['QuickConnect', '/QuickConnect/Connect', keyArgs] as const
}

export function useGetQuickConnectConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.QuickConnect.Connect.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectConnectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.QuickConnect.Connect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuickConnectConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.QuickConnect.Connect.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectConnectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.QuickConnect.Connect.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.QuickConnect.Connect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuickConnectDeauthorizeKey() {
  return ['QuickConnect', '/QuickConnect/Deauthorize', 'POST'] as const
}

export function usePostQuickConnectDeauthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.QuickConnect.Deauthorize.post>[0]
      options?: Parameters<typeof client.QuickConnect.Deauthorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuickConnectDeauthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.QuickConnect.Deauthorize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.QuickConnect.Deauthorize.post>[0]
        options?: Parameters<typeof client.QuickConnect.Deauthorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.QuickConnect.Deauthorize.post>[0]
            options?: Parameters<typeof client.QuickConnect.Deauthorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.QuickConnect.Deauthorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuickConnectInitiateKey() {
  return ['QuickConnect', '/QuickConnect/Initiate'] as const
}

export function useGetQuickConnectInitiate<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.QuickConnect.Initiate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectInitiateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.QuickConnect.Initiate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuickConnectInitiate<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.QuickConnect.Initiate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectInitiateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.QuickConnect.Initiate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.QuickConnect.Initiate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuickConnectStatusKey() {
  return ['QuickConnect', '/QuickConnect/Status'] as const
}

export function useGetQuickConnectStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.QuickConnect.Status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuickConnectStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.QuickConnect.Status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuickConnectStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.QuickConnect.Status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuickConnectStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.QuickConnect.Status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.QuickConnect.Status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesKey() {
  return ['Repositories', '/Repositories'] as const
}

export function useGetRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Repositories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRepositoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Repositories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRepositoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Repositories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesKey() {
  return ['Repositories', '/Repositories', 'POST'] as const
}

export function usePostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.Repositories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Repositories.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Repositories.post>[0]
      options?: Parameters<typeof client.Repositories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Repositories.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Repositories.post>[0]
        options?: Parameters<typeof client.Repositories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Repositories.post>[0]
            options?: Parameters<typeof client.Repositories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Repositories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScheduledTasksKey(options?: Parameters<typeof client.ScheduledTasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ScheduledTasks', '/ScheduledTasks', keyArgs] as const
}

export function useGetScheduledTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.ScheduledTasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ScheduledTasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduledTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ScheduledTasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduledTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.ScheduledTasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ScheduledTasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduledTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ScheduledTasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ScheduledTasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScheduledTasksRunningTaskIdKey() {
  return ['ScheduledTasks', '/ScheduledTasks/Running/{taskId}', 'POST'] as const
}

export function usePostScheduledTasksRunningTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ScheduledTasks.Running>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScheduledTasksRunningTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[0]
            options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ScheduledTasks.Running(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScheduledTasksRunningTaskIdKey() {
  return ['ScheduledTasks', '/ScheduledTasks/Running/{taskId}', 'DELETE'] as const
}

export function useDeleteScheduledTasksRunningTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ScheduledTasks.Running>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScheduledTasksRunningTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks.Running>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ScheduledTasks.Running>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ScheduledTasks.Running(params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScheduledTasksTaskIdKey(params: Parameters<typeof client.ScheduledTasks>[0]) {
  return ['ScheduledTasks', '/ScheduledTasks/{taskId}', params] as const
}

export function useGetScheduledTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ScheduledTasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ScheduledTasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduledTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ScheduledTasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduledTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ScheduledTasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ScheduledTasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScheduledTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ScheduledTasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScheduledTasksTaskIdTriggersKey() {
  return ['ScheduledTasks', '/ScheduledTasks/{taskId}/Triggers', 'POST'] as const
}

export function usePostScheduledTasksTaskIdTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ScheduledTasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScheduledTasksTaskIdTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ScheduledTasks>['Triggers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ScheduledTasks(params)
          .Triggers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchHintsKey(options: Parameters<typeof client.Search.Hints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search/Hints', keyArgs] as const
}

export function useGetSearchHints<
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Hints.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Search.Hints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchHintsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Search.Hints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchHints<
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Hints.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.Search.Hints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchHintsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Search.Hints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Search.Hints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSessionsKey(options?: Parameters<typeof client.Sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Sessions', '/Sessions', keyArgs] as const
}

export function useGetSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSessionsCapabilitiesKey() {
  return ['Sessions', '/Sessions/Capabilities', 'POST'] as const
}

export function usePostSessionsCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Sessions.Capabilities.post>[0]
      options?: Parameters<typeof client.Sessions.Capabilities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsCapabilitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Sessions.Capabilities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Sessions.Capabilities.post>[0]
        options?: Parameters<typeof client.Sessions.Capabilities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Sessions.Capabilities.post>[0]
            options?: Parameters<typeof client.Sessions.Capabilities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Capabilities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsCapabilitiesFullKey() {
  return ['Sessions', '/Sessions/Capabilities/Full', 'POST'] as const
}

export function usePostSessionsCapabilitiesFull<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Sessions.Capabilities.Full.post>[0]
      options?: Parameters<typeof client.Sessions.Capabilities.Full.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsCapabilitiesFullKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Sessions.Capabilities.Full.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Sessions.Capabilities.Full.post>[0]
        options?: Parameters<typeof client.Sessions.Capabilities.Full.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Sessions.Capabilities.Full.post>[0]
            options?: Parameters<typeof client.Sessions.Capabilities.Full.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Capabilities.Full.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsLogoutKey() {
  return ['Sessions', '/Sessions/Logout', 'POST'] as const
}

export function usePostSessionsLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.Logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Sessions.Logout.post>[0]
      options?: Parameters<typeof client.Sessions.Logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Sessions.Logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Sessions.Logout.post>[0]
        options?: Parameters<typeof client.Sessions.Logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Sessions.Logout.post>[0]
            options?: Parameters<typeof client.Sessions.Logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsPlayingKey() {
  return ['Sessions', '/Sessions/Playing', 'POST'] as const
}

export function usePostSessionsPlaying<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.Playing.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Sessions.Playing.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsPlayingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Sessions.Playing.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Sessions.Playing.post>[0]
        options?: Parameters<typeof client.Sessions.Playing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Sessions.Playing.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Playing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsPlayingPingKey() {
  return ['Sessions', '/Sessions/Playing/Ping', 'POST'] as const
}

export function usePostSessionsPlayingPing<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Sessions.Playing.Ping.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsPlayingPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Sessions.Playing.Ping.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Sessions.Playing.Ping.post>[0]
        options?: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Sessions.Playing.Ping.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.Ping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Playing.Ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsPlayingProgressKey() {
  return ['Sessions', '/Sessions/Playing/Progress', 'POST'] as const
}

export function usePostSessionsPlayingProgress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Sessions.Playing.Progress.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.Progress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsPlayingProgressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Sessions.Playing.Progress.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Sessions.Playing.Progress.post>[0]
        options?: Parameters<typeof client.Sessions.Playing.Progress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Sessions.Playing.Progress.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.Progress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Playing.Progress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsPlayingStoppedKey() {
  return ['Sessions', '/Sessions/Playing/Stopped', 'POST'] as const
}

export function usePostSessionsPlayingStopped<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Sessions.Playing.Stopped.post>[0]
      options?: Parameters<typeof client.Sessions.Playing.Stopped.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsPlayingStoppedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Sessions.Playing.Stopped.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Sessions.Playing.Stopped.post>[0]
        options?: Parameters<typeof client.Sessions.Playing.Stopped.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Sessions.Playing.Stopped.post>[0]
            options?: Parameters<typeof client.Sessions.Playing.Stopped.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Playing.Stopped.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsViewingKey() {
  return ['Sessions', '/Sessions/Viewing', 'POST'] as const
}

export function usePostSessionsViewing<
  TError = Exclude<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Sessions.Viewing.post>[0]
      options: Parameters<typeof client.Sessions.Viewing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsViewingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Sessions.Viewing.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Sessions.Viewing.post>[0]
        options: Parameters<typeof client.Sessions.Viewing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Sessions.Viewing.post>[0]
            options: Parameters<typeof client.Sessions.Viewing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions.Viewing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdCommandKey() {
  return ['Sessions', '/Sessions/{sessionId}/Command', 'POST'] as const
}

export function usePostSessionsSessionIdCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Command']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Sessions>['Command']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions(params).Command.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdCommandCommandKey() {
  return ['Sessions', '/Sessions/{sessionId}/Command/{command}', 'POST'] as const
}

export function usePostSessionsSessionIdCommandCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['Command']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdCommandCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['Command']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Sessions(params)
          .Command(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdMessageKey() {
  return ['Sessions', '/Sessions/{sessionId}/Message', 'POST'] as const
}

export function usePostSessionsSessionIdMessage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
        options: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
        options: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[0]
            options: Parameters<ReturnType<typeof client.Sessions>['Message']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions(params).Message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdPlayingKey() {
  return ['Sessions', '/Sessions/{sessionId}/Playing', 'POST'] as const
}

export function usePostSessionsSessionIdPlaying<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[0]
        options: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdPlayingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Playing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[0]
        options: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[0]
            options: Parameters<ReturnType<typeof client.Sessions>['Playing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions(params).Playing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdPlayingCommandKey() {
  return ['Sessions', '/Sessions/{sessionId}/Playing/{command}', 'POST'] as const
}

export function usePostSessionsSessionIdPlayingCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['Playing']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdPlayingCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['Playing']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Sessions(params)
          .Playing(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdSystemCommandKey() {
  return ['Sessions', '/Sessions/{sessionId}/System/{command}', 'POST'] as const
}

export function usePostSessionsSessionIdSystemCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['System']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdSystemCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['System']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['System']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Sessions(params)
          .System(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdUserUserIdKey() {
  return ['Sessions', '/Sessions/{sessionId}/User/{userId}', 'POST'] as const
}

export function usePostSessionsSessionIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['User']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Sessions(params)
          .User(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSessionsSessionIdUserUserIdKey() {
  return ['Sessions', '/Sessions/{sessionId}/User/{userId}', 'DELETE'] as const
}

export function useDeleteSessionsSessionIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  params2: Parameters<ReturnType<typeof client.Sessions>['User']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSessionsSessionIdUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Sessions>['User']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Sessions(params)
          .User(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsSessionIdViewingKey() {
  return ['Sessions', '/Sessions/{sessionId}/Viewing', 'POST'] as const
}

export function usePostSessionsSessionIdViewing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[0]
        options: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsSessionIdViewingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Sessions>['Viewing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[0]
        options: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[0]
            options: Parameters<ReturnType<typeof client.Sessions>['Viewing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Sessions(params).Viewing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShowsNextUpKey(options?: Parameters<typeof client.Shows.NextUp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/NextUp', keyArgs] as const
}

export function useGetShowsNextUp<
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.NextUp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shows.NextUp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsNextUpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows.NextUp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsNextUp<
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.NextUp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shows.NextUp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsNextUpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shows.NextUp.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows.NextUp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsUpcomingKey(options?: Parameters<typeof client.Shows.Upcoming.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/Upcoming', keyArgs] as const
}

export function useGetShowsUpcoming<
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shows.Upcoming.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsUpcomingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows.Upcoming.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsUpcoming<
  TError = Exclude<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shows.Upcoming.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsUpcomingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shows.Upcoming.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows.Upcoming.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsItemIdSimilarKey(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{itemId}/Similar', params, keyArgs] as const
}

export function useGetShowsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shows>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsSeriesIdEpisodesKey(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{seriesId}/Episodes', params, keyArgs] as const
}

export function useGetShowsSeriesIdEpisodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsSeriesIdEpisodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows(params).Episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsSeriesIdEpisodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shows>['Episodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsSeriesIdEpisodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Episodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows(params).Episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsSeriesIdSeasonsKey(
  params: Parameters<typeof client.Shows>[0],
  options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shows', '/Shows/{seriesId}/Seasons', params, keyArgs] as const
}

export function useGetShowsSeriesIdSeasons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsSeriesIdSeasonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows(params).Seasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsSeriesIdSeasons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shows>['Seasons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsSeriesIdSeasonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shows>['Seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shows(params).Seasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSongsIdInstantMixKey(
  params: Parameters<typeof client.Songs>[0],
  options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Songs', '/Songs/{id}/InstantMix', params, keyArgs] as const
}

export function useGetSongsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Songs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSongsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Songs(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSongsIdInstantMix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Songs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Songs>['InstantMix']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSongsIdInstantMixKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Songs>['InstantMix']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Songs(params).InstantMix.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStartupCompleteKey() {
  return ['Startup', '/Startup/Complete', 'POST'] as const
}

export function usePostStartupComplete<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Complete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.Complete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Startup.Complete.post>[0]
      options?: Parameters<typeof client.Startup.Complete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartupCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Startup.Complete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Startup.Complete.post>[0]
        options?: Parameters<typeof client.Startup.Complete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Startup.Complete.post>[0]
            options?: Parameters<typeof client.Startup.Complete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Startup.Complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStartupConfigurationKey() {
  return ['Startup', '/Startup/Configuration'] as const
}

export function useGetStartupConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.Configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Startup.Configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStartupConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Startup.Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStartupConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.Configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Startup.Configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStartupConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Startup.Configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Startup.Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStartupConfigurationKey() {
  return ['Startup', '/Startup/Configuration', 'POST'] as const
}

export function usePostStartupConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.Configuration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.Configuration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Startup.Configuration.post>[0]
      options?: Parameters<typeof client.Startup.Configuration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartupConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Startup.Configuration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Startup.Configuration.post>[0]
        options?: Parameters<typeof client.Startup.Configuration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Startup.Configuration.post>[0]
            options?: Parameters<typeof client.Startup.Configuration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Startup.Configuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStartupFirstUserKey() {
  return ['Startup', '/Startup/FirstUser'] as const
}

export function useGetStartupFirstUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Startup.FirstUser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStartupFirstUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Startup.FirstUser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStartupFirstUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Startup.FirstUser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStartupFirstUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Startup.FirstUser.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Startup.FirstUser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStartupRemoteAccessKey() {
  return ['Startup', '/Startup/RemoteAccess', 'POST'] as const
}

export function usePostStartupRemoteAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Startup.RemoteAccess.post>[0]
      options?: Parameters<typeof client.Startup.RemoteAccess.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartupRemoteAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Startup.RemoteAccess.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Startup.RemoteAccess.post>[0]
        options?: Parameters<typeof client.Startup.RemoteAccess.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Startup.RemoteAccess.post>[0]
            options?: Parameters<typeof client.Startup.RemoteAccess.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Startup.RemoteAccess.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStartupUserKey() {
  return ['Startup', '/Startup/User'] as const
}

export function useGetStartupUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Startup.User.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStartupUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Startup.User.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStartupUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Startup.User.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStartupUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Startup.User.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Startup.User.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStartupUserKey() {
  return ['Startup', '/Startup/User', 'POST'] as const
}

export function usePostStartupUser<
  TError = Exclude<Awaited<ReturnType<typeof client.Startup.User.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Startup.User.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Startup.User.post>[0]
      options?: Parameters<typeof client.Startup.User.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartupUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Startup.User.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Startup.User.post>[0]
        options?: Parameters<typeof client.Startup.User.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Startup.User.post>[0]
            options?: Parameters<typeof client.Startup.User.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Startup.User.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStudiosKey(options?: Parameters<typeof client.Studios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios', keyArgs] as const
}

export function useGetStudios<
  TError = Exclude<Awaited<ReturnType<typeof client.Studios.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Studios.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStudios<
  TError = Exclude<Awaited<ReturnType<typeof client.Studios.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Studios.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Studios.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStudiosNameKey(
  params: Parameters<typeof client.Studios>[0],
  options?: Parameters<ReturnType<typeof client.Studios>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}', params, keyArgs] as const
}

export function useGetStudiosName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Studios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Studios>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStudiosName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Studios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Studios>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Studios>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStudiosNameImagesImageTypeKey(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useGetStudiosNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStudiosNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadStudiosNameImagesImageTypeKey(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Studios', '/Studios/{name}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useHeadStudiosNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadStudiosNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadStudiosNameImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Studios>[0],
  params2: Parameters<ReturnType<typeof client.Studios>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadStudiosNameImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Studios(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStudiosNameImagesImageTypeImageIndexKey(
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

export function useGetStudiosNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Studios(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStudiosNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStudiosNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Studios(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadStudiosNameImagesImageTypeImageIndexKey(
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

export function useHeadStudiosNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadStudiosNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Studios(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadStudiosNameImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadStudiosNameImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Studios>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Studios(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncPlayBufferingKey() {
  return ['SyncPlay', '/SyncPlay/Buffering', 'POST'] as const
}

export function usePostSyncPlayBuffering<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.Buffering.post>[0]
      options?: Parameters<typeof client.SyncPlay.Buffering.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayBufferingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Buffering.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.Buffering.post>[0]
        options?: Parameters<typeof client.SyncPlay.Buffering.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.Buffering.post>[0]
            options?: Parameters<typeof client.SyncPlay.Buffering.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Buffering.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayJoinKey() {
  return ['SyncPlay', '/SyncPlay/Join', 'POST'] as const
}

export function usePostSyncPlayJoin<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.Join.post>[0]
      options?: Parameters<typeof client.SyncPlay.Join.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Join.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.Join.post>[0]
        options?: Parameters<typeof client.SyncPlay.Join.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.Join.post>[0]
            options?: Parameters<typeof client.SyncPlay.Join.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayLeaveKey() {
  return ['SyncPlay', '/SyncPlay/Leave', 'POST'] as const
}

export function usePostSyncPlayLeave<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.SyncPlay.Leave.post>[0]
      options?: Parameters<typeof client.SyncPlay.Leave.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Leave.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.SyncPlay.Leave.post>[0]
        options?: Parameters<typeof client.SyncPlay.Leave.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.SyncPlay.Leave.post>[0]
            options?: Parameters<typeof client.SyncPlay.Leave.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Leave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncPlayListKey() {
  return ['SyncPlay', '/SyncPlay/List'] as const
}

export function useGetSyncPlayList<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.List.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.SyncPlay.List.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSyncPlayListKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SyncPlay.List.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncPlayList<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.List.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.SyncPlay.List.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSyncPlayListKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.List.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SyncPlay.List.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncPlayMovePlaylistItemKey() {
  return ['SyncPlay', '/SyncPlay/MovePlaylistItem', 'POST'] as const
}

export function usePostSyncPlayMovePlaylistItem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayMovePlaylistItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.MovePlaylistItem.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[0]
        options?: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.MovePlaylistItem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.MovePlaylistItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayNewKey() {
  return ['SyncPlay', '/SyncPlay/New', 'POST'] as const
}

export function usePostSyncPlayNew<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.New.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.New.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.New.post>[0]
      options?: Parameters<typeof client.SyncPlay.New.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayNewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.New.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.New.post>[0]
        options?: Parameters<typeof client.SyncPlay.New.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.New.post>[0]
            options?: Parameters<typeof client.SyncPlay.New.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.New.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayNextItemKey() {
  return ['SyncPlay', '/SyncPlay/NextItem', 'POST'] as const
}

export function usePostSyncPlayNextItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.NextItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.NextItem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayNextItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.NextItem.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.NextItem.post>[0]
        options?: Parameters<typeof client.SyncPlay.NextItem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.NextItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.NextItem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.NextItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayPauseKey() {
  return ['SyncPlay', '/SyncPlay/Pause', 'POST'] as const
}

export function usePostSyncPlayPause<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.SyncPlay.Pause.post>[0]
      options?: Parameters<typeof client.SyncPlay.Pause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Pause.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.SyncPlay.Pause.post>[0]
        options?: Parameters<typeof client.SyncPlay.Pause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.SyncPlay.Pause.post>[0]
            options?: Parameters<typeof client.SyncPlay.Pause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayPingKey() {
  return ['SyncPlay', '/SyncPlay/Ping', 'POST'] as const
}

export function usePostSyncPlayPing<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.Ping.post>[0]
      options?: Parameters<typeof client.SyncPlay.Ping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Ping.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.Ping.post>[0]
        options?: Parameters<typeof client.SyncPlay.Ping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.Ping.post>[0]
            options?: Parameters<typeof client.SyncPlay.Ping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayPreviousItemKey() {
  return ['SyncPlay', '/SyncPlay/PreviousItem', 'POST'] as const
}

export function usePostSyncPlayPreviousItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.PreviousItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.PreviousItem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayPreviousItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.PreviousItem.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.PreviousItem.post>[0]
        options?: Parameters<typeof client.SyncPlay.PreviousItem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.PreviousItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.PreviousItem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.PreviousItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayQueueKey() {
  return ['SyncPlay', '/SyncPlay/Queue', 'POST'] as const
}

export function usePostSyncPlayQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.Queue.post>[0]
      options?: Parameters<typeof client.SyncPlay.Queue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Queue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.Queue.post>[0]
        options?: Parameters<typeof client.SyncPlay.Queue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.Queue.post>[0]
            options?: Parameters<typeof client.SyncPlay.Queue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Queue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayReadyKey() {
  return ['SyncPlay', '/SyncPlay/Ready', 'POST'] as const
}

export function usePostSyncPlayReady<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.Ready.post>[0]
      options?: Parameters<typeof client.SyncPlay.Ready.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayReadyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Ready.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.Ready.post>[0]
        options?: Parameters<typeof client.SyncPlay.Ready.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.Ready.post>[0]
            options?: Parameters<typeof client.SyncPlay.Ready.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Ready.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayRemoveFromPlaylistKey() {
  return ['SyncPlay', '/SyncPlay/RemoveFromPlaylist', 'POST'] as const
}

export function usePostSyncPlayRemoveFromPlaylist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[0]
      options?: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayRemoveFromPlaylistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.RemoveFromPlaylist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[0]
        options?: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[0]
            options?: Parameters<typeof client.SyncPlay.RemoveFromPlaylist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.RemoveFromPlaylist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlaySeekKey() {
  return ['SyncPlay', '/SyncPlay/Seek', 'POST'] as const
}

export function usePostSyncPlaySeek<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.Seek.post>[0]
      options?: Parameters<typeof client.SyncPlay.Seek.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlaySeekKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Seek.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.Seek.post>[0]
        options?: Parameters<typeof client.SyncPlay.Seek.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.Seek.post>[0]
            options?: Parameters<typeof client.SyncPlay.Seek.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Seek.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlaySetIgnoreWaitKey() {
  return ['SyncPlay', '/SyncPlay/SetIgnoreWait', 'POST'] as const
}

export function usePostSyncPlaySetIgnoreWait<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlaySetIgnoreWaitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.SetIgnoreWait.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[0]
        options?: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetIgnoreWait.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.SetIgnoreWait.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlaySetNewQueueKey() {
  return ['SyncPlay', '/SyncPlay/SetNewQueue', 'POST'] as const
}

export function usePostSyncPlaySetNewQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.SetNewQueue.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetNewQueue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlaySetNewQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.SetNewQueue.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.SetNewQueue.post>[0]
        options?: Parameters<typeof client.SyncPlay.SetNewQueue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.SetNewQueue.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetNewQueue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.SetNewQueue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlaySetPlaylistItemKey() {
  return ['SyncPlay', '/SyncPlay/SetPlaylistItem', 'POST'] as const
}

export function usePostSyncPlaySetPlaylistItem<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlaySetPlaylistItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.SetPlaylistItem.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[0]
        options?: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetPlaylistItem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.SetPlaylistItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlaySetRepeatModeKey() {
  return ['SyncPlay', '/SyncPlay/SetRepeatMode', 'POST'] as const
}

export function usePostSyncPlaySetRepeatMode<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlaySetRepeatModeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.SetRepeatMode.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[0]
        options?: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetRepeatMode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.SetRepeatMode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlaySetShuffleModeKey() {
  return ['SyncPlay', '/SyncPlay/SetShuffleMode', 'POST'] as const
}

export function usePostSyncPlaySetShuffleMode<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[0]
      options?: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlaySetShuffleModeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.SyncPlay.SetShuffleMode.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[0]
        options?: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[0]
            options?: Parameters<typeof client.SyncPlay.SetShuffleMode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.SetShuffleMode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayStopKey() {
  return ['SyncPlay', '/SyncPlay/Stop', 'POST'] as const
}

export function usePostSyncPlayStop<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.SyncPlay.Stop.post>[0]
      options?: Parameters<typeof client.SyncPlay.Stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.SyncPlay.Stop.post>[0]
        options?: Parameters<typeof client.SyncPlay.Stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.SyncPlay.Stop.post>[0]
            options?: Parameters<typeof client.SyncPlay.Stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPlayUnpauseKey() {
  return ['SyncPlay', '/SyncPlay/Unpause', 'POST'] as const
}

export function usePostSyncPlayUnpause<
  TError = Exclude<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.SyncPlay.Unpause.post>[0]
      options?: Parameters<typeof client.SyncPlay.Unpause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPlayUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SyncPlay.Unpause.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.SyncPlay.Unpause.post>[0]
        options?: Parameters<typeof client.SyncPlay.Unpause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.SyncPlay.Unpause.post>[0]
            options?: Parameters<typeof client.SyncPlay.Unpause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SyncPlay.Unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemActivityLogEntriesKey(
  options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['System', '/System/ActivityLog/Entries', keyArgs] as const
}

export function useGetSystemActivityLogEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemActivityLogEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.ActivityLog.Entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemActivityLogEntries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.ActivityLog.Entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemActivityLogEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.System.ActivityLog.Entries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.ActivityLog.Entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemConfigurationKey() {
  return ['System', '/System/Configuration'] as const
}

export function useGetSystemConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Configuration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Configuration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSystemConfigurationKey() {
  return ['System', '/System/Configuration', 'POST'] as const
}

export function usePostSystemConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Configuration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Configuration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.System.Configuration.post>[0]
      options?: Parameters<typeof client.System.Configuration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.System.Configuration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.System.Configuration.post>[0]
        options?: Parameters<typeof client.System.Configuration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.System.Configuration.post>[0]
            options?: Parameters<typeof client.System.Configuration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.System.Configuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemConfigurationMetadataOptionsDefaultKey() {
  return ['System', '/System/Configuration/MetadataOptions/Default'] as const
}

export function useGetSystemConfigurationMetadataOptionsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Configuration.MetadataOptions.Default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConfigurationMetadataOptionsDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.System.Configuration.MetadataOptions.Default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemConfigurationMetadataOptionsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Configuration.MetadataOptions.Default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConfigurationMetadataOptionsDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.System.Configuration.MetadataOptions.Default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.System.Configuration.MetadataOptions.Default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemConfigurationKeyKey(
  params: Parameters<typeof client.System.Configuration>[0],
) {
  return ['System', '/System/Configuration/{key}', params] as const
}

export function useGetSystemConfigurationKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.System.Configuration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.System.Configuration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConfigurationKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Configuration(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemConfigurationKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.System.Configuration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.System.Configuration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConfigurationKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Configuration(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSystemConfigurationKeyKey() {
  return ['System', '/System/Configuration/{key}', 'POST'] as const
}

export function usePostSystemConfigurationKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.System.Configuration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
        options?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemConfigurationKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.System.Configuration>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
        options?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[0]
            options?: Parameters<ReturnType<typeof client.System.Configuration>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.System.Configuration(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemEndpointKey() {
  return ['System', '/System/Endpoint'] as const
}

export function useGetSystemEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Endpoint.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Endpoint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemEndpointKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Endpoint.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Endpoint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemEndpointKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Endpoint.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemInfoKey() {
  return ['System', '/System/Info'] as const
}

export function useGetSystemInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemInfoPublicKey() {
  return ['System', '/System/Info/Public'] as const
}

export function useGetSystemInfoPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Info.Public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Info.Public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Info.Public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Info.Public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemInfoPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Info.Public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Info.Public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Info.Public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Info.Public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Info.Public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemLogsKey() {
  return ['System', '/System/Logs'] as const
}

export function useGetSystemLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemLogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemLogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemLogsLogKey(options: Parameters<typeof client.System.Logs.Log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['System', '/System/Logs/Log', keyArgs] as const
}

export function useGetSystemLogsLog<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.Log.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.System.Logs.Log.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemLogsLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Logs.Log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemLogsLog<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Logs.Log.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.System.Logs.Log.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemLogsLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Logs.Log.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Logs.Log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSystemMediaEncoderPathKey() {
  return ['System', '/System/MediaEncoder/Path', 'POST'] as const
}

export function usePostSystemMediaEncoderPath<
  TError = Exclude<Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.System.MediaEncoder.Path.post>[0]
      options?: Parameters<typeof client.System.MediaEncoder.Path.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemMediaEncoderPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.System.MediaEncoder.Path.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.System.MediaEncoder.Path.post>[0]
        options?: Parameters<typeof client.System.MediaEncoder.Path.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.System.MediaEncoder.Path.post>[0]
            options?: Parameters<typeof client.System.MediaEncoder.Path.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.System.MediaEncoder.Path.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemPingKey() {
  return ['System', '/System/Ping'] as const
}

export function useGetSystemPing<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemPing<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.Ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.Ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.Ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSystemPingKey() {
  return ['System', '/System/Ping', 'POST'] as const
}

export function usePostSystemPing<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Ping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Ping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.System.Ping.post>[0]
      options?: Parameters<typeof client.System.Ping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.System.Ping.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.System.Ping.post>[0]
        options?: Parameters<typeof client.System.Ping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.System.Ping.post>[0]
            options?: Parameters<typeof client.System.Ping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.System.Ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSystemRestartKey() {
  return ['System', '/System/Restart', 'POST'] as const
}

export function usePostSystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Restart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Restart.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.System.Restart.post>[0]
      options?: Parameters<typeof client.System.Restart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.System.Restart.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.System.Restart.post>[0]
        options?: Parameters<typeof client.System.Restart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.System.Restart.post>[0]
            options?: Parameters<typeof client.System.Restart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.System.Restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSystemShutdownKey() {
  return ['System', '/System/Shutdown', 'POST'] as const
}

export function usePostSystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.System.Shutdown.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.Shutdown.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.System.Shutdown.post>[0]
      options?: Parameters<typeof client.System.Shutdown.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.System.Shutdown.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.System.Shutdown.post>[0]
        options?: Parameters<typeof client.System.Shutdown.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.System.Shutdown.post>[0]
            options?: Parameters<typeof client.System.Shutdown.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.System.Shutdown.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemWakeOnLanInfoKey() {
  return ['System', '/System/WakeOnLanInfo'] as const
}

export function useGetSystemWakeOnLanInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.WakeOnLanInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemWakeOnLanInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.WakeOnLanInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemWakeOnLanInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.System.WakeOnLanInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemWakeOnLanInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.System.WakeOnLanInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.System.WakeOnLanInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrailersKey(options?: Parameters<typeof client.Trailers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Trailers', '/Trailers', keyArgs] as const
}

export function useGetTrailers<
  TError = Exclude<Awaited<ReturnType<typeof client.Trailers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Trailers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrailersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trailers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrailers<
  TError = Exclude<Awaited<ReturnType<typeof client.Trailers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Trailers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrailersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Trailers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trailers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrailersItemIdSimilarKey(
  params: Parameters<typeof client.Trailers>[0],
  options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Trailers', '/Trailers/{itemId}/Similar', params, keyArgs] as const
}

export function useGetTrailersItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trailers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrailersItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trailers(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrailersItemIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trailers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Trailers>['Similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrailersItemIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Trailers>['Similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trailers(params).Similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersAuthenticateByNameKey() {
  return ['Users', '/Users/AuthenticateByName', 'POST'] as const
}

export function usePostUsersAuthenticateByName<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Users.AuthenticateByName.post>[0]
      options?: Parameters<typeof client.Users.AuthenticateByName.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersAuthenticateByNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Users.AuthenticateByName.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Users.AuthenticateByName.post>[0]
        options?: Parameters<typeof client.Users.AuthenticateByName.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Users.AuthenticateByName.post>[0]
            options?: Parameters<typeof client.Users.AuthenticateByName.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users.AuthenticateByName.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersAuthenticateWithQuickConnectKey() {
  return ['Users', '/Users/AuthenticateWithQuickConnect', 'POST'] as const
}

export function usePostUsersAuthenticateWithQuickConnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[0]
      options?: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersAuthenticateWithQuickConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Users.AuthenticateWithQuickConnect.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[0]
        options?: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[0]
            options?: Parameters<typeof client.Users.AuthenticateWithQuickConnect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users.AuthenticateWithQuickConnect.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersForgotPasswordKey() {
  return ['Users', '/Users/ForgotPassword', 'POST'] as const
}

export function usePostUsersForgotPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Users.ForgotPassword.post>[0]
      options?: Parameters<typeof client.Users.ForgotPassword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersForgotPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Users.ForgotPassword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Users.ForgotPassword.post>[0]
        options?: Parameters<typeof client.Users.ForgotPassword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Users.ForgotPassword.post>[0]
            options?: Parameters<typeof client.Users.ForgotPassword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users.ForgotPassword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersForgotPasswordPinKey() {
  return ['Users', '/Users/ForgotPassword/Pin', 'POST'] as const
}

export function usePostUsersForgotPasswordPin<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Users.ForgotPassword.Pin.post>[0]
      options?: Parameters<typeof client.Users.ForgotPassword.Pin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersForgotPasswordPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Users.ForgotPassword.Pin.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Users.ForgotPassword.Pin.post>[0]
        options?: Parameters<typeof client.Users.ForgotPassword.Pin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Users.ForgotPassword.Pin.post>[0]
            options?: Parameters<typeof client.Users.ForgotPassword.Pin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users.ForgotPassword.Pin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeKey() {
  return ['Users', '/Users/Me'] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.Me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.Me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.Me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Users.Me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.Me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersNewKey() {
  return ['Users', '/Users/New', 'POST'] as const
}

export function usePostUsersNew<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.New.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.New.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Users.New.post>[0]
      options?: Parameters<typeof client.Users.New.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersNewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Users.New.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Users.New.post>[0]
        options?: Parameters<typeof client.Users.New.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Users.New.post>[0]
            options?: Parameters<typeof client.Users.New.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users.New.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersPublicKey() {
  return ['Users', '/Users/Public'] as const
}

export function useGetUsersPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.Public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.Public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.Users.Public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Users.Public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Users.Public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users.Public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{userId}', params] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdKey() {
  return ['Users', '/Users/{userId}', 'POST'] as const
}

export function usePostUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Users>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdKey() {
  return ['Users', '/Users/{userId}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdAuthenticateKey() {
  return ['Users', '/Users/{userId}/Authenticate', 'POST'] as const
}

export function usePostUsersUserIdAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[0]
        options: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Authenticate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[0]
        options: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[0]
            options: Parameters<ReturnType<typeof client.Users>['Authenticate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).Authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdConfigurationKey() {
  return ['Users', '/Users/{userId}/Configuration', 'POST'] as const
}

export function usePostUsersUserIdConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['Configuration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).Configuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdEasyPasswordKey() {
  return ['Users', '/Users/{userId}/EasyPassword', 'POST'] as const
}

export function usePostUsersUserIdEasyPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdEasyPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['EasyPassword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['EasyPassword']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).EasyPassword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdFavoriteItemsItemIdKey() {
  return ['Users', '/Users/{userId}/FavoriteItems/{itemId}', 'POST'] as const
}

export function usePostUsersUserIdFavoriteItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdFavoriteItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .FavoriteItems(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdFavoriteItemsItemIdKey() {
  return ['Users', '/Users/{userId}/FavoriteItems/{itemId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdFavoriteItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['FavoriteItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdFavoriteItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['FavoriteItems']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .FavoriteItems(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdGroupingOptionsKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{userId}/GroupingOptions', params] as const
}

export function useGetUsersUserIdGroupingOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['GroupingOptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdGroupingOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).GroupingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdGroupingOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['GroupingOptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdGroupingOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['GroupingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).GroupingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdImagesImageTypeKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useGetUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Images(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdImagesImageTypeKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}', 'POST'] as const
}

export function usePostUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdImagesImageTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdImagesImageTypeKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}', 'DELETE'] as const
}

export function useDeleteUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdImagesImageTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadUsersUserIdImagesImageTypeKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Images/{imageType}', params, params2, keyArgs] as const
}

export function useHeadUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadUsersUserIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadUsersUserIdImagesImageType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadUsersUserIdImagesImageTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Images(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdImagesImageTypeImageIndexKey(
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

export function useGetUsersUserIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadUsersUserIdImagesImageTypeImageIndexKey(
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

export function useHeadUsersUserIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadUsersUserIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadUsersUserIdImagesImageTypeImageIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadUsersUserIdImagesImageTypeImageIndexKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['head']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdImagesImageTypeIndexKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}/{index}', 'POST'] as const
}

export function usePostUsersUserIdImagesImageTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdImagesImageTypeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdImagesImageTypeIndexKey() {
  return ['Users', '/Users/{userId}/Images/{imageType}/{index}', 'DELETE'] as const
}

export function useDeleteUsersUserIdImagesImageTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Images']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Users>['Images']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdImagesImageTypeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.Users>['Images']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .Images(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdItemsKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items', params, keyArgs] as const
}

export function useGetUsersUserIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdItemsLatestKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items/Latest', params, keyArgs] as const
}

export function useGetUsersUserIdItemsLatest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsLatestKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.Latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsLatest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsLatestKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.Latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdItemsResumeKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Items/Resume', params, keyArgs] as const
}

export function useGetUsersUserIdItemsResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsResumeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.Resume.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Resume']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsResumeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Resume']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.Resume.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdItemsRootKey(params: Parameters<typeof client.Users>[0]) {
  return ['Users', '/Users/{userId}/Items/Root', params] as const
}

export function useGetUsersUserIdItemsRoot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Root']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.Root.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsRoot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Items']['Root']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Items']['Root']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items.Root.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdItemsItemIdKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}', params, params2] as const
}

export function useGetUsersUserIdItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdItemsItemIdIntrosKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}/Intros', params, params2] as const
}

export function useGetUsersUserIdItemsItemIdIntros<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdIntrosKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items(params2).Intros.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsItemIdIntros<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdIntrosKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Intros']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Items(params2).Intros.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdItemsItemIdLocalTrailersKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}/LocalTrailers', params, params2] as const
}

export function useGetUsersUserIdItemsItemIdLocalTrailers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdLocalTrailersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Items(params2)
          .LocalTrailers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsItemIdLocalTrailers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdLocalTrailersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['LocalTrailers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Items(params2)
          .LocalTrailers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdItemsItemIdRatingKey() {
  return ['Users', '/Users/{userId}/Items/{itemId}/Rating', 'POST'] as const
}

export function usePostUsersUserIdItemsItemIdRating<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdItemsItemIdRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .Items(params2)
          .Rating.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdItemsItemIdRatingKey() {
  return ['Users', '/Users/{userId}/Items/{itemId}/Rating', 'DELETE'] as const
}

export function useDeleteUsersUserIdItemsItemIdRating<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdItemsItemIdRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['Items']>['Rating']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .Items(params2)
          .Rating.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdItemsItemIdSpecialFeaturesKey(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
) {
  return ['Users', '/Users/{userId}/Items/{itemId}/SpecialFeatures', params, params2] as const
}

export function useGetUsersUserIdItemsItemIdSpecialFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdSpecialFeaturesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Items(params2)
          .SpecialFeatures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdItemsItemIdSpecialFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['Items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdItemsItemIdSpecialFeaturesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Users>['Items']>['SpecialFeatures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Users(params)
          .Items(params2)
          .SpecialFeatures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdPasswordKey() {
  return ['Users', '/Users/{userId}/Password', 'POST'] as const
}

export function usePostUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['Password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['Password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['Password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['Password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Users>['Password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['Password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).Password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdPlayedItemsItemIdKey() {
  return ['Users', '/Users/{userId}/PlayedItems/{itemId}', 'POST'] as const
}

export function usePostUsersUserIdPlayedItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdPlayedItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .PlayedItems(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdPlayedItemsItemIdKey() {
  return ['Users', '/Users/{userId}/PlayedItems/{itemId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdPlayedItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayedItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdPlayedItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayedItems']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .PlayedItems(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdPlayingItemsItemIdKey() {
  return ['Users', '/Users/{userId}/PlayingItems/{itemId}', 'POST'] as const
}

export function usePostUsersUserIdPlayingItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdPlayingItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .PlayingItems(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdPlayingItemsItemIdKey() {
  return ['Users', '/Users/{userId}/PlayingItems/{itemId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdPlayingItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdPlayingItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .PlayingItems(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdPlayingItemsItemIdProgressKey() {
  return ['Users', '/Users/{userId}/PlayingItems/{itemId}/Progress', 'POST'] as const
}

export function usePostUsersUserIdPlayingItemsItemIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  params2: Parameters<ReturnType<typeof client.Users>['PlayingItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdPlayingItemsItemIdProgressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Users>['PlayingItems']>['Progress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Users(params)
          .PlayingItems(params2)
          .Progress.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdPolicyKey() {
  return ['Users', '/Users/{userId}/Policy', 'POST'] as const
}

export function usePostUsersUserIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Users>['Policy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Users(params).Policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdSuggestionsKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Suggestions', params, keyArgs] as const
}

export function useGetUsersUserIdSuggestions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSuggestionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdSuggestions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Suggestions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSuggestionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Suggestions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdViewsKey(
  params: Parameters<typeof client.Users>[0],
  options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Users', '/Users/{userId}/Views', params, keyArgs] as const
}

export function useGetUsersUserIdViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdViewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Views.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Users>['Views']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdViewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Users>['Views']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Users(params).Views.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVideosActiveEncodingsKey() {
  return ['Videos', '/Videos/ActiveEncodings', 'DELETE'] as const
}

export function useDeleteVideosActiveEncodings<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Videos.ActiveEncodings.delete>[0]
      options?: Parameters<typeof client.Videos.ActiveEncodings.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVideosActiveEncodingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Videos.ActiveEncodings.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Videos.ActiveEncodings.delete>[0]
        options?: Parameters<typeof client.Videos.ActiveEncodings.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Videos.ActiveEncodings.delete>[0]
            options?: Parameters<typeof client.Videos.ActiveEncodings.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.Videos.ActiveEncodings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVideosMergeVersionsKey() {
  return ['Videos', '/Videos/MergeVersions', 'POST'] as const
}

export function usePostVideosMergeVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Videos.MergeVersions.post>[0]
      options: Parameters<typeof client.Videos.MergeVersions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVideosMergeVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Videos.MergeVersions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Videos.MergeVersions.post>[0]
        options: Parameters<typeof client.Videos.MergeVersions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Videos.MergeVersions.post>[0]
            options: Parameters<typeof client.Videos.MergeVersions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Videos.MergeVersions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVideosItemIdAdditionalPartsKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/AdditionalParts', params, keyArgs] as const
}

export function useGetVideosItemIdAdditionalParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdAdditionalPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params).AdditionalParts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdAdditionalParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['AdditionalParts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdAdditionalPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['AdditionalParts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params).AdditionalParts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVideosItemIdAlternateSourcesKey() {
  return ['Videos', '/Videos/{itemId}/AlternateSources', 'DELETE'] as const
}

export function useDeleteVideosItemIdAlternateSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVideosItemIdAlternateSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['AlternateSources']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Videos>['AlternateSources']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Videos(params)
          .AlternateSources.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVideosItemIdSubtitlesKey() {
  return ['Videos', '/Videos/{itemId}/Subtitles', 'POST'] as const
}

export function usePostVideosItemIdSubtitles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVideosItemIdSubtitlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['Subtitles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Videos>['Subtitles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Videos(params).Subtitles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVideosItemIdSubtitlesIndexKey() {
  return ['Videos', '/Videos/{itemId}/Subtitles/{index}', 'DELETE'] as const
}

export function useDeleteVideosItemIdSubtitlesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['Subtitles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVideosItemIdSubtitlesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Videos>['Subtitles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Videos(params)
          .Subtitles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVideosItemIdHlsPlaylistIdStreamM3u8Key(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['hls']>[0],
) {
  return ['Videos', '/Videos/{itemId}/hls/{playlistId}/stream.m3u8', params, params2] as const
}

export function useGetVideosItemIdHlsPlaylistIdStreamM3u8<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdHlsPlaylistIdStreamM3u8Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Videos(params)
          .hls(params2)
          ['stream.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdHlsPlaylistIdStreamM3u8<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  params2: Parameters<ReturnType<typeof client.Videos>['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdHlsPlaylistIdStreamM3u8Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Videos>['hls']>['stream.m3u8']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Videos(params)
          .hls(params2)
          ['stream.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideosItemIdLiveM3u8Key(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/live.m3u8', params, keyArgs] as const
}

export function useGetVideosItemIdLiveM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdLiveM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['live.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdLiveM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['live.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdLiveM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['live.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['live.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideosItemIdMainM3u8Key(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/main.m3u8', params, keyArgs] as const
}

export function useGetVideosItemIdMainM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdMainM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['main.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdMainM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['main.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdMainM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['main.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['main.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideosItemIdMasterM3u8Key(
  params: Parameters<typeof client.Videos>[0],
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/master.m3u8', params, keyArgs] as const
}

export function useGetVideosItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['master.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['master.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadVideosItemIdMasterM3u8Key(
  params: Parameters<typeof client.Videos>[0],
  options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/master.m3u8', params, keyArgs] as const
}

export function useHeadVideosItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadVideosItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['master.m3u8'].head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadVideosItemIdMasterM3u8<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.Videos>['master.m3u8']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadVideosItemIdMasterM3u8Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['master.m3u8']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params)['master.m3u8'].head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideosItemIdStreamKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/stream', params, keyArgs] as const
}

export function useGetVideosItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params).stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params).stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadVideosItemIdStreamKey(
  params: Parameters<typeof client.Videos>[0],
  options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Videos', '/Videos/{itemId}/stream', params, keyArgs] as const
}

export function useHeadVideosItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadVideosItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params).stream.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadVideosItemIdStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Videos>['stream']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadVideosItemIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Videos>['stream']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Videos(params).stream.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Key(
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

export function useGetVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Key(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Videos(params)(params2)
          .Subtitles(params3)
          ['subtitles.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Subtitles']>['subtitles.m3u8']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Key(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Videos(params)(params2)
          .Subtitles(params3)
          ['subtitles.m3u8'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideosVideoIdMediaSourceIdAttachmentsIndexKey(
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

export function useGetVideosVideoIdMediaSourceIdAttachmentsIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosVideoIdMediaSourceIdAttachmentsIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Videos(params)(params2)
          .Attachments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideosVideoIdMediaSourceIdAttachmentsIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVideosVideoIdMediaSourceIdAttachmentsIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Videos>>['Attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Videos(params)(params2)
          .Attachments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYearsKey(options?: Parameters<typeof client.Years.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Years', '/Years', keyArgs] as const
}

export function useGetYears<
  TError = Exclude<Awaited<ReturnType<typeof client.Years.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Years.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetYearsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYears<
  TError = Exclude<Awaited<ReturnType<typeof client.Years.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Years.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetYearsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Years.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYearsYearKey(
  params: Parameters<typeof client.Years>[0],
  options?: Parameters<ReturnType<typeof client.Years>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Years', '/Years/{year}', params, keyArgs] as const
}

export function useGetYearsYear<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Years>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Years>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYearsYearKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Years(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYearsYear<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Years>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Years>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYearsYearKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.Years>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Years(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebConfigurationPageKey(
  options?: Parameters<typeof client.web.ConfigurationPage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web', '/web/ConfigurationPage', keyArgs] as const
}

export function useGetWebConfigurationPage<
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.web.ConfigurationPage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebConfigurationPageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web.ConfigurationPage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebConfigurationPage<
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.web.ConfigurationPage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebConfigurationPageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.web.ConfigurationPage.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web.ConfigurationPage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebConfigurationPagesKey(
  options?: Parameters<typeof client.web.ConfigurationPages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['web', '/web/ConfigurationPages', keyArgs] as const
}

export function useGetWebConfigurationPages<
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.web.ConfigurationPages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebConfigurationPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web.ConfigurationPages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebConfigurationPages<
  TError = Exclude<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.web.ConfigurationPages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebConfigurationPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.web.ConfigurationPages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.web.ConfigurationPages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
