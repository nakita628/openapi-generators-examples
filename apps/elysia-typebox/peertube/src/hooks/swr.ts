import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getDownloadKey() {
  return ['download'] as const
}

export function getFeedsKey() {
  return ['feeds'] as const
}

export function getStaticKey() {
  return ['static'] as const
}

export function getGetStaticWebVideosFilenameKey(
  params: Parameters<(typeof client.static)['web-videos']>[0],
) {
  return ['static', '/static/web-videos/{filename}', params] as const
}

export function useGetStaticWebVideosFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticWebVideosFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['web-videos'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStaticWebVideosFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticWebVideosFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['web-videos'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStaticWebVideosPrivateFilenameKey(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['static', '/static/web-videos/private/{filename}', params, keyArgs] as const
}

export function useGetStaticWebVideosPrivateFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticWebVideosPrivateFilenameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['web-videos'].private(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStaticWebVideosPrivateFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticWebVideosPrivateFilenameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['web-videos'].private(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStaticStreamingPlaylistsHlsFilenameKey(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
) {
  return ['static', '/static/streaming-playlists/hls/{filename}', params] as const
}

export function useGetStaticStreamingPlaylistsHlsFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticStreamingPlaylistsHlsFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['streaming-playlists']
          .hls(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStaticStreamingPlaylistsHlsFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticStreamingPlaylistsHlsFilenameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['streaming-playlists']
          .hls(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStaticStreamingPlaylistsHlsPrivateFilenameKey(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: Parameters<
    ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['static', '/static/streaming-playlists/hls/private/{filename}', params, keyArgs] as const
}

export function useGetStaticStreamingPlaylistsHlsPrivateFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticStreamingPlaylistsHlsPrivateFilenameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['streaming-playlists'].hls
          .private(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStaticStreamingPlaylistsHlsPrivateFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStaticStreamingPlaylistsHlsPrivateFilenameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.static['streaming-playlists'].hls
          .private(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDownloadVideosGenerateVideoIdOrUUIDKey(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['download', '/download/videos/generate/{videoIdOrUUID}', params, keyArgs] as const
}

export function useGetDownloadVideosGenerateVideoIdOrUUID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDownloadVideosGenerateVideoIdOrUUIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.download.videos.generate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDownloadVideosGenerateVideoIdOrUUID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDownloadVideosGenerateVideoIdOrUUIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.download.videos.generate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeedsPodcastVideosXmlKey(
  options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feeds', '/feeds/podcast/videos.xml', keyArgs] as const
}

export function useGetFeedsPodcastVideosXml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedsPodcastVideosXmlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.podcast['videos.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeedsPodcastVideosXml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedsPodcastVideosXmlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.podcast['videos.xml'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeedsPodcastVideoChaptersJsonKey(
  options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feeds', '/feeds/podcast/video-chapters.json', keyArgs] as const
}

export function useGetFeedsPodcastVideoChaptersJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedsPodcastVideoChaptersJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.podcast['video-chapters.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeedsPodcastVideoChaptersJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeedsPodcastVideoChaptersJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.podcast['video-chapters.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameKey(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return ['api', '/api/v1/accounts/{name}', params] as const
}

export function useGetApiV1AccountsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameVideosKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/videos', params, keyArgs] as const
}

export function useGetApiV1AccountsNameVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsNameVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameFollowersKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/followers', params, keyArgs] as const
}

export function useGetApiV1AccountsNameFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsNameFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsKey(options?: Parameters<typeof client.api.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts', keyArgs] as const
}

export function useGetApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ConfigKey() {
  return ['api', '/api/v1/config'] as const
}

export function useGetApiV1Config<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Config<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ConfigAboutKey() {
  return ['api', '/api/v1/config/about'] as const
}

export function useGetApiV1ConfigAbout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.about.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.about.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.config.about.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigAboutKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.about.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.config.about.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ConfigAbout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.about.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.about.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.config.about.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigAboutKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.about.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.config.about.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ConfigCustomKey() {
  return ['api', '/api/v1/config/custom'] as const
}

export function useGetApiV1ConfigCustom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.config.custom.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigCustomKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.config.custom.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ConfigCustom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.config.custom.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigCustomKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.config.custom.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ConfigCustomKey() {
  return ['api', '/api/v1/config/custom', 'PUT'] as const
}

export function usePutApiV1ConfigCustom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.config.custom.put>[0]
      options?: Parameters<typeof client.api.v1.config.custom.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ConfigCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.config.custom.put>[0]
        options?: Parameters<typeof client.api.v1.config.custom.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.config.custom.put>[0]
            options?: Parameters<typeof client.api.v1.config.custom.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config.custom.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ConfigCustomKey() {
  return ['api', '/api/v1/config/custom', 'DELETE'] as const
}

export function useDeleteApiV1ConfigCustom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.config.custom.delete>[0]
      options?: Parameters<typeof client.api.v1.config.custom.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ConfigCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.config.custom.delete>[0]
        options?: Parameters<typeof client.api.v1.config.custom.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.config.custom.delete>[0]
            options?: Parameters<typeof client.api.v1.config.custom.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config.custom.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ConfigInstanceBannerPickKey() {
  return ['api', '/api/v1/config/instance-banner/pick', 'POST'] as const
}

export function usePostApiV1ConfigInstanceBannerPick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ConfigInstanceBannerPickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[0]
        options?: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1.config)['instance-banner']['pick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config['instance-banner'].pick.post(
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

export function getDeleteApiV1ConfigInstanceBannerKey() {
  return ['api', '/api/v1/config/instance-banner', 'DELETE'] as const
}

export function useDeleteApiV1ConfigInstanceBanner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ConfigInstanceBannerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[0]
        options?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[0]
            options?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config['instance-banner'].delete(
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

export function getPostApiV1ConfigInstanceAvatarPickKey() {
  return ['api', '/api/v1/config/instance-avatar/pick', 'POST'] as const
}

export function usePostApiV1ConfigInstanceAvatarPick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ConfigInstanceAvatarPickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[0]
        options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1.config)['instance-avatar']['pick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config['instance-avatar'].pick.post(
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

export function getDeleteApiV1ConfigInstanceAvatarKey() {
  return ['api', '/api/v1/config/instance-avatar', 'DELETE'] as const
}

export function useDeleteApiV1ConfigInstanceAvatar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ConfigInstanceAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[0]
        options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[0]
            options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config['instance-avatar'].delete(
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

export function getPostApiV1ConfigInstanceLogoLogoTypePickKey() {
  return ['api', '/api/v1/config/instance-logo/{logoType}/pick', 'POST'] as const
}

export function usePostApiV1ConfigInstanceLogoLogoTypePick<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.config)['instance-logo']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ConfigInstanceLogoLogoTypePickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config['instance-logo'](params).pick.post(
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

export function getDeleteApiV1ConfigInstanceLogoLogoTypeKey() {
  return ['api', '/api/v1/config/instance-logo/{logoType}', 'DELETE'] as const
}

export function useDeleteApiV1ConfigInstanceLogoLogoType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.config)['instance-logo']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ConfigInstanceLogoLogoTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']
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
              ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.config['instance-logo'](params).delete(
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

export function getGetApiV1CustomPagesHomepageInstanceKey() {
  return ['api', '/api/v1/custom-pages/homepage/instance'] as const
}

export function useGetApiV1CustomPagesHomepageInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomPagesHomepageInstanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['custom-pages'].homepage.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomPagesHomepageInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomPagesHomepageInstanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['custom-pages'].homepage.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CustomPagesHomepageInstanceKey() {
  return ['api', '/api/v1/custom-pages/homepage/instance', 'PUT'] as const
}

export function usePutApiV1CustomPagesHomepageInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>[0]
      options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CustomPagesHomepageInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>[0]
        options?: Parameters<
          (typeof client.api.v1)['custom-pages']['homepage']['instance']['put']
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
            body: Parameters<
              (typeof client.api.v1)['custom-pages']['homepage']['instance']['put']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['custom-pages']['homepage']['instance']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['custom-pages'].homepage.instance.put(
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

export function getPostApiV1JobsPauseKey() {
  return ['api', '/api/v1/jobs/pause', 'POST'] as const
}

export function usePostApiV1JobsPause<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.jobs.pause.post>[0]
      options?: Parameters<typeof client.api.v1.jobs.pause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1JobsPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.jobs.pause.post>[0]
        options?: Parameters<typeof client.api.v1.jobs.pause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.jobs.pause.post>[0]
            options?: Parameters<typeof client.api.v1.jobs.pause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.jobs.pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1JobsResumeKey() {
  return ['api', '/api/v1/jobs/resume', 'POST'] as const
}

export function usePostApiV1JobsResume<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.jobs.resume.post>[0]
      options?: Parameters<typeof client.api.v1.jobs.resume.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1JobsResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.jobs.resume.post>[0]
        options?: Parameters<typeof client.api.v1.jobs.resume.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.jobs.resume.post>[0]
            options?: Parameters<typeof client.api.v1.jobs.resume.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.jobs.resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1JobsStateKey(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/jobs/{state}', params, keyArgs] as const
}

export function useGetApiV1JobsState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1JobsStateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1JobsState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1JobsStateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1JobsJobTypeJobIdCancelKey() {
  return ['api', '/api/v1/jobs/{jobType}/{jobId}/cancel', 'POST'] as const
}

export function usePostApiV1JobsJobTypeJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.jobs>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1JobsJobTypeJobIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[1]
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
              ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .jobs(params)(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerFollowersKey(
  options?: Parameters<typeof client.api.v1.server.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/followers', keyArgs] as const
}

export function useGetApiV1ServerFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1ServerFollowersHandleKey() {
  return ['api', '/api/v1/server/followers/{handle}', 'DELETE'] as const
}

export function useDeleteApiV1ServerFollowersHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.followers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ServerFollowersHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server
          .followers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ServerFollowersHandleRejectKey() {
  return ['api', '/api/v1/server/followers/{handle}/reject', 'POST'] as const
}

export function usePostApiV1ServerFollowersHandleReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.followers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerFollowersHandleRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[1]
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
              ReturnType<typeof client.api.v1.server.followers>['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.server.followers>['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server
          .followers(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ServerFollowersHandleAcceptKey() {
  return ['api', '/api/v1/server/followers/{handle}/accept', 'POST'] as const
}

export function usePostApiV1ServerFollowersHandleAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.followers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerFollowersHandleAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[1]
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
              ReturnType<typeof client.api.v1.server.followers>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.server.followers>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server
          .followers(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerFollowingKey(
  options?: Parameters<typeof client.api.v1.server.following.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/following', keyArgs] as const
}

export function useGetApiV1ServerFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.following.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerFollowingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.following.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerFollowingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerFollowingKey() {
  return ['api', '/api/v1/server/following', 'POST'] as const
}

export function usePostApiV1ServerFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.following.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.following.post>[0]
      options?: Parameters<typeof client.api.v1.server.following.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerFollowingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.following.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.following.post>[0]
        options?: Parameters<typeof client.api.v1.server.following.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.following.post>[0]
            options?: Parameters<typeof client.api.v1.server.following.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.following.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ServerFollowingHostOrHandleKey() {
  return ['api', '/api/v1/server/following/{hostOrHandle}', 'DELETE'] as const
}

export function useDeleteApiV1ServerFollowingHostOrHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.following>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ServerFollowingHostOrHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server
          .following(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersKey(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function useGetApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersKey() {
  return ['api', '/api/v1/users', 'POST'] as const
}

export function usePostApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.post>[0]
      options?: Parameters<typeof client.api.v1.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.post>[0]
        options?: Parameters<typeof client.api.v1.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.post>[0]
            options?: Parameters<typeof client.api.v1.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersIdKey(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/{id}', params, keyArgs] as const
}

export function useGetApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1UsersIdKey() {
  return ['api', '/api/v1/users/{id}', 'PUT'] as const
}

export function usePutApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersIdKey() {
  return ['api', '/api/v1/users/{id}', 'DELETE'] as const
}

export function useDeleteApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersIdBlockKey() {
  return ['api', '/api/v1/users/{id}/block', 'POST'] as const
}

export function usePostApiV1UsersIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users(params).block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersIdUnblockKey() {
  return ['api', '/api/v1/users/{id}/unblock', 'POST'] as const
}

export function usePostApiV1UsersIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdUnblockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .unblock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1OauthClientsLocalKey() {
  return ['api', '/api/v1/oauth-clients/local'] as const
}

export function useGetApiV1OauthClientsLocal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['oauth-clients']['local']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OauthClientsLocalKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['oauth-clients'].local.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1OauthClientsLocal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['oauth-clients']['local']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1OauthClientsLocalKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['oauth-clients'].local.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersTokenKey() {
  return ['api', '/api/v1/users/token', 'POST'] as const
}

export function usePostApiV1UsersToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.token.post>[0]
      options?: Parameters<typeof client.api.v1.users.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.token.post>[0]
        options?: Parameters<typeof client.api.v1.users.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.token.post>[0]
            options?: Parameters<typeof client.api.v1.users.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersRevokeTokenKey() {
  return ['api', '/api/v1/users/revoke-token', 'POST'] as const
}

export function usePostApiV1UsersRevokeToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRevokeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[0]
        options?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[0]
            options?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users['revoke-token'].post(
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

export function getGetApiV1UsersIdTokenSessionsKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{id}/token-sessions', params] as const
}

export function useGetApiV1UsersIdTokenSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersIdTokenSessionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .users(params)
          ['token-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersIdTokenSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersIdTokenSessionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .users(params)
          ['token-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersIdTokenSessionsTokenSessionIdRevokeKey() {
  return ['api', '/api/v1/users/{id}/token-sessions/{tokenSessionId}/revoke', 'POST'] as const
}

export function usePostApiV1UsersIdTokenSessionsTokenSessionIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdTokenSessionsTokenSessionIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          ['token-sessions'](params2)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersAskSendVerifyEmailKey() {
  return ['api', '/api/v1/users/ask-send-verify-email', 'POST'] as const
}

export function usePostApiV1UsersAskSendVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersAskSendVerifyEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[0]
        options?: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[0]
            options?: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users['ask-send-verify-email'].post(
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

export function getPostApiV1UsersRegistrationsAskSendVerifyEmailKey() {
  return ['api', '/api/v1/users/registrations/ask-send-verify-email', 'POST'] as const
}

export function usePostApiV1UsersRegistrationsAskSendVerifyEmail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegistrationsAskSendVerifyEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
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
            body: Parameters<
              (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.registrations[
          'ask-send-verify-email'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersIdVerifyEmailKey() {
  return ['api', '/api/v1/users/{id}/verify-email', 'POST'] as const
}

export function usePostApiV1UsersIdVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdVerifyEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          ['verify-email'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersRegistrationsRegistrationIdVerifyEmailKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}/verify-email', 'POST'] as const
}

export function usePostApiV1UsersRegistrationsRegistrationIdVerifyEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegistrationsRegistrationIdVerifyEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users
          .registrations(params)
          ['verify-email'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersAskResetPasswordKey() {
  return ['api', '/api/v1/users/ask-reset-password', 'POST'] as const
}

export function usePostApiV1UsersAskResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersAskResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[0]
        options?: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[0]
            options?: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users['ask-reset-password'].post(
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

export function getPostApiV1UsersIdResetPasswordKey() {
  return ['api', '/api/v1/users/{id}/reset-password', 'POST'] as const
}

export function usePostApiV1UsersIdResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['reset-password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          ['reset-password'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersIdTwoFactorRequestKey() {
  return ['api', '/api/v1/users/{id}/two-factor/request', 'POST'] as const
}

export function usePostApiV1UsersIdTwoFactorRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdTwoFactorRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          ['two-factor'].request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersIdTwoFactorConfirmRequestKey() {
  return ['api', '/api/v1/users/{id}/two-factor/confirm-request', 'POST'] as const
}

export function usePostApiV1UsersIdTwoFactorConfirmRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdTwoFactorConfirmRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          ['two-factor']['confirm-request'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersIdTwoFactorDisableKey() {
  return ['api', '/api/v1/users/{id}/two-factor/disable', 'POST'] as const
}

export function usePostApiV1UsersIdTwoFactorDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersIdTwoFactorDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          ['two-factor'].disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1UsersUserIdImportsImportResumableKey() {
  return ['api', '/api/v1/users/{userId}/imports/import-resumable', 'PUT'] as const
}

export function usePutApiV1UsersUserIdImportsImportResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1UsersUserIdImportsImportResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .imports['import-resumable'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdImportsImportResumableKey() {
  return ['api', '/api/v1/users/{userId}/imports/import-resumable', 'POST'] as const
}

export function usePostApiV1UsersUserIdImportsImportResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdImportsImportResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .imports['import-resumable'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersUserIdImportsImportResumableKey() {
  return ['api', '/api/v1/users/{userId}/imports/import-resumable', 'DELETE'] as const
}

export function useDeleteApiV1UsersUserIdImportsImportResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersUserIdImportsImportResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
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
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .imports['import-resumable'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersUserIdImportsLatestKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/imports/latest', params] as const
}

export function useGetApiV1UsersUserIdImportsLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdImportsLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).imports.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersUserIdImportsLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdImportsLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).imports.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersUserIdExportsRequestKey() {
  return ['api', '/api/v1/users/{userId}/exports/request', 'POST'] as const
}

export function usePostApiV1UsersUserIdExportsRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['exports']['request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserIdExportsRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users>['exports']['request']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['exports']['request']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['exports']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .exports.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersUserIdExportsKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/exports', params] as const
}

export function useGetApiV1UsersUserIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdExportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersUserIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users>['exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersUserIdExportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1UsersUserIdExportsIdKey() {
  return ['api', '/api/v1/users/{userId}/exports/{id}', 'DELETE'] as const
}

export function useDeleteApiV1UsersUserIdExportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.users>['exports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersUserIdExportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .exports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeKey() {
  return ['api', '/api/v1/users/me'] as const
}

export function useGetApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1UsersMeKey() {
  return ['api', '/api/v1/users/me', 'PUT'] as const
}

export function usePutApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.put>[0]
      options?: Parameters<typeof client.api.v1.users.me.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1UsersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.put>[0]
        options?: Parameters<typeof client.api.v1.users.me.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.put>[0]
            options?: Parameters<typeof client.api.v1.users.me.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersMeKey() {
  return ['api', '/api/v1/users/me', 'DELETE'] as const
}

export function useDeleteApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.users.me.delete>[0]
      options?: Parameters<typeof client.api.v1.users.me.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.users.me.delete>[0]
        options?: Parameters<typeof client.api.v1.users.me.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.users.me.delete>[0]
            options?: Parameters<typeof client.api.v1.users.me.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeVideosCommentsKey(
  options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/videos/comments', keyArgs] as const
}

export function useGetApiV1UsersMeVideosComments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.videos.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeVideosComments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.videos.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeVideosImportsKey(
  options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/videos/imports', keyArgs] as const
}

export function useGetApiV1UsersMeVideosImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosImportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.videos.imports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeVideosImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosImportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.videos.imports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeVideoQuotaUsedKey() {
  return ['api', '/api/v1/users/me/video-quota-used'] as const
}

export function useGetApiV1UsersMeVideoQuotaUsed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.users.me)['video-quota-used']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideoQuotaUsedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me['video-quota-used'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeVideoQuotaUsed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.users.me)['video-quota-used']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideoQuotaUsedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me['video-quota-used'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeVideosVideoIdOrUUIDRatingKey(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
) {
  return ['api', '/api/v1/users/me/videos/{videoIdOrUUID}/rating', params] as const
}

export function useGetApiV1UsersMeVideosVideoIdOrUUIDRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosVideoIdOrUUIDRatingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me
          .videos(params)
          .rating.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeVideosVideoIdOrUUIDRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosVideoIdOrUUIDRatingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me
          .videos(params)
          .rating.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeVideosKey(
  options?: Parameters<typeof client.api.v1.users.me.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/videos', keyArgs] as const
}

export function useGetApiV1UsersMeVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeSubscriptionsKey(
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/subscriptions', keyArgs] as const
}

export function useGetApiV1UsersMeSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersMeSubscriptionsKey() {
  return ['api', '/api/v1/users/me/subscriptions', 'POST'] as const
}

export function usePostApiV1UsersMeSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.subscriptions.post>[0]
        options?: Parameters<typeof client.api.v1.users.me.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.subscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.users.me.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.subscriptions.post(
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

export function getGetApiV1UsersMeSubscriptionsExistKey(
  options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/subscriptions/exist', keyArgs] as const
}

export function useGetApiV1UsersMeSubscriptionsExist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsExistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.subscriptions.exist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeSubscriptionsExist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsExistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.subscriptions.exist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeSubscriptionsVideosKey(
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/subscriptions/videos', keyArgs] as const
}

export function useGetApiV1UsersMeSubscriptionsVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.subscriptions.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeSubscriptionsVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.subscriptions.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeSubscriptionsSubscriptionHandleKey(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
) {
  return ['api', '/api/v1/users/me/subscriptions/{subscriptionHandle}', params] as const
}

export function useGetApiV1UsersMeSubscriptionsSubscriptionHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsSubscriptionHandleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeSubscriptionsSubscriptionHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeSubscriptionsSubscriptionHandleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1UsersMeSubscriptionsSubscriptionHandleKey() {
  return ['api', '/api/v1/users/me/subscriptions/{subscriptionHandle}', 'DELETE'] as const
}

export function useDeleteApiV1UsersMeSubscriptionsSubscriptionHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersMeSubscriptionsSubscriptionHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeNotificationsKey(
  options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/notifications', keyArgs] as const
}

export function useGetApiV1UsersMeNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersMeNotificationsReadKey() {
  return ['api', '/api/v1/users/me/notifications/read', 'POST'] as const
}

export function usePostApiV1UsersMeNotificationsRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.notifications.read.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.notifications.read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeNotificationsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.notifications.read.post>[0]
        options?: Parameters<typeof client.api.v1.users.me.notifications.read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.notifications.read.post>[0]
            options?: Parameters<typeof client.api.v1.users.me.notifications.read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.notifications.read.post(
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

export function getPostApiV1UsersMeNotificationsReadAllKey() {
  return ['api', '/api/v1/users/me/notifications/read-all', 'POST'] as const
}

export function usePostApiV1UsersMeNotificationsReadAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeNotificationsReadAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[0]
        options?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1.users.me.notifications)['read-all']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.notifications['read-all'].post(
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

export function getPutApiV1UsersMeNotificationSettingsKey() {
  return ['api', '/api/v1/users/me/notification-settings', 'PUT'] as const
}

export function usePutApiV1UsersMeNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[0]
      options?: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1UsersMeNotificationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[0]
        options?: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[0]
            options?: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me['notification-settings'].put(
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

export function getPostApiV1UsersMeNewFeatureInfoReadKey() {
  return ['api', '/api/v1/users/me/new-feature-info/read', 'POST'] as const
}

export function usePostApiV1UsersMeNewFeatureInfoRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeNewFeatureInfoReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[0]
        options?: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1.users.me)['new-feature-info']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me['new-feature-info'].read.post(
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

export function getGetApiV1UsersMeHistoryVideosKey(
  options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/history/videos', keyArgs] as const
}

export function useGetApiV1UsersMeHistoryVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeHistoryVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.history.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeHistoryVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeHistoryVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.history.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1UsersMeHistoryVideosVideoIdOrUUIDKey() {
  return ['api', '/api/v1/users/me/history/videos/{videoIdOrUUID}', 'DELETE'] as const
}

export function useDeleteApiV1UsersMeHistoryVideosVideoIdOrUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.history.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersMeHistoryVideosVideoIdOrUUIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.me.history.videos>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.history
          .videos(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersMeHistoryVideosRemoveKey() {
  return ['api', '/api/v1/users/me/history/videos/remove', 'POST'] as const
}

export function usePostApiV1UsersMeHistoryVideosRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeHistoryVideosRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[0]
        options?: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[0]
            options?: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.history.videos.remove.post(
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

export function getPostApiV1UsersMeAvatarPickKey() {
  return ['api', '/api/v1/users/me/avatar/pick', 'POST'] as const
}

export function usePostApiV1UsersMeAvatarPick<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeAvatarPickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[0]
        options?: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[0]
            options?: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.avatar.pick.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersMeAvatarKey() {
  return ['api', '/api/v1/users/me/avatar', 'DELETE'] as const
}

export function useDeleteApiV1UsersMeAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.users.me.avatar.delete>[0]
      options?: Parameters<typeof client.api.v1.users.me.avatar.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersMeAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.users.me.avatar.delete>[0]
        options?: Parameters<typeof client.api.v1.users.me.avatar.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.users.me.avatar.delete>[0]
            options?: Parameters<typeof client.api.v1.users.me.avatar.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.avatar.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersRegisterKey() {
  return ['api', '/api/v1/users/register', 'POST'] as const
}

export function usePostApiV1UsersRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.register.post>[0]
      options?: Parameters<typeof client.api.v1.users.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.register.post>[0]
        options?: Parameters<typeof client.api.v1.users.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.register.post>[0]
            options?: Parameters<typeof client.api.v1.users.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersRegistrationsRequestKey() {
  return ['api', '/api/v1/users/registrations/request', 'POST'] as const
}

export function usePostApiV1UsersRegistrationsRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.registrations.request.post>[0]
      options?: Parameters<typeof client.api.v1.users.registrations.request.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegistrationsRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.registrations.request.post>[0]
        options?: Parameters<typeof client.api.v1.users.registrations.request.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.registrations.request.post>[0]
            options?: Parameters<typeof client.api.v1.users.registrations.request.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.registrations.request.post(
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

export function getPostApiV1UsersRegistrationsRegistrationIdAcceptKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}/accept', 'POST'] as const
}

export function usePostApiV1UsersRegistrationsRegistrationIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegistrationsRegistrationIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users
          .registrations(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersRegistrationsRegistrationIdRejectKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}/reject', 'POST'] as const
}

export function usePostApiV1UsersRegistrationsRegistrationIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegistrationsRegistrationIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users
          .registrations(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersRegistrationsRegistrationIdKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}', 'DELETE'] as const
}

export function useDeleteApiV1UsersRegistrationsRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersRegistrationsRegistrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users
          .registrations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersRegistrationsKey(
  options?: Parameters<typeof client.api.v1.users.registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/registrations', keyArgs] as const
}

export function useGetApiV1UsersRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersRegistrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersRegistrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosOwnershipKey(
  options?: Parameters<typeof client.api.v1.videos.ownership.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/ownership', keyArgs] as const
}

export function useGetApiV1VideosOwnership<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.ownership.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosOwnershipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosOwnership<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.ownership.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosOwnershipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideosOwnershipIdAcceptKey() {
  return ['api', '/api/v1/videos/ownership/{id}/accept', 'POST'] as const
}

export function usePostApiV1VideosOwnershipIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.ownership>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosOwnershipIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos
          .ownership(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosOwnershipIdRefuseKey() {
  return ['api', '/api/v1/videos/ownership/{id}/refuse', 'POST'] as const
}

export function usePostApiV1VideosOwnershipIdRefuse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.ownership>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosOwnershipIdRefuseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[1]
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
              ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos
          .ownership(params)
          .refuse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosOwnershipIdKey() {
  return ['api', '/api/v1/videos/ownership/{id}', 'DELETE'] as const
}

export function useDeleteApiV1VideosOwnershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.ownership>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosOwnershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos
          .ownership(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosVideoIdOrUUIDOwnershipKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{videoIdOrUUID}/ownership', params, keyArgs] as const
}

export function useGetApiV1VideosVideoIdOrUUIDOwnership<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosVideoIdOrUUIDOwnershipKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosVideoIdOrUUIDOwnership<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosVideoIdOrUUIDOwnershipKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideosVideoIdOrUUIDGiveOwnershipKey() {
  return ['api', '/api/v1/videos/{videoIdOrUUID}/give-ownership', 'POST'] as const
}

export function usePostApiV1VideosVideoIdOrUUIDGiveOwnership<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosVideoIdOrUUIDGiveOwnershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos>['give-ownership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['give-ownership'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsOwnershipKey(
  options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/ownership', keyArgs] as const
}

export function useGetApiV1VideoChannelsOwnership<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsOwnershipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-channels'].ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsOwnership<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsOwnershipKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-channels'].ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsOwnershipIdAcceptKey() {
  return ['api', '/api/v1/video-channels/ownership/{id}/accept', 'POST'] as const
}

export function usePostApiV1VideoChannelsOwnershipIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsOwnershipIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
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
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels']
          .ownership(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsOwnershipIdRefuseKey() {
  return ['api', '/api/v1/video-channels/ownership/{id}/refuse', 'POST'] as const
}

export function usePostApiV1VideoChannelsOwnershipIdRefuse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsOwnershipIdRefuseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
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
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels']
          .ownership(params)
          .refuse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideoChannelsOwnershipIdKey() {
  return ['api', '/api/v1/video-channels/ownership/{id}', 'DELETE'] as const
}

export function useDeleteApiV1VideoChannelsOwnershipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoChannelsOwnershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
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
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels']
          .ownership(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsChannelHandleOwnershipKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/ownership', params, keyArgs] as const
}

export function useGetApiV1VideoChannelsChannelHandleOwnership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleOwnershipKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandleOwnership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleOwnershipKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).ownership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsChannelHandleGiveOwnershipKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/give-ownership', 'POST'] as const
}

export function usePostApiV1VideoChannelsChannelHandleGiveOwnership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsChannelHandleGiveOwnershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params)[
          'give-ownership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdTokenKey() {
  return ['api', '/api/v1/videos/{id}/token', 'POST'] as const
}

export function usePostApiV1VideosIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos(params).token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdStudioEditKey() {
  return ['api', '/api/v1/videos/{id}/studio/edit', 'POST'] as const
}

export function usePostApiV1VideosIdStudioEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdStudioEditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .studio.edit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdDuplicateKey() {
  return ['api', '/api/v1/videos/{id}/duplicate', 'POST'] as const
}

export function usePostApiV1VideosIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosKey(options?: Parameters<typeof client.api.v1.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos', keyArgs] as const
}

export function useGetApiV1Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RecommendationsVideosKey(
  options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recommendations/videos', keyArgs] as const
}

export function useGetApiV1RecommendationsVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecommendationsVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recommendations.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecommendationsVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecommendationsVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recommendations.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosCategoriesKey() {
  return ['api', '/api/v1/videos/categories'] as const
}

export function useGetApiV1VideosCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosLicencesKey() {
  return ['api', '/api/v1/videos/licences'] as const
}

export function useGetApiV1VideosLicences<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.licences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLicencesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.licences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosLicences<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.licences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLicencesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.licences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosLanguagesKey(
  options?: Parameters<typeof client.api.v1.videos.languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/languages', keyArgs] as const
}

export function useGetApiV1VideosLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosPrivaciesKey() {
  return ['api', '/api/v1/videos/privacies'] as const
}

export function useGetApiV1VideosPrivacies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.privacies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosPrivaciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.privacies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosPrivacies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.privacies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosPrivaciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.privacies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdKey(params: Parameters<typeof client.api.v1.videos>[0]) {
  return ['api', '/api/v1/videos/{id}', params] as const
}

export function useGetApiV1VideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideosIdKey() {
  return ['api', '/api/v1/videos/{id}', 'PUT'] as const
}

export function usePutApiV1VideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdKey() {
  return ['api', '/api/v1/videos/{id}', 'DELETE'] as const
}

export function useDeleteApiV1VideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdViewsKey() {
  return ['api', '/api/v1/videos/{id}/views', 'POST'] as const
}

export function usePostApiV1VideosIdViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdViewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos(params).views.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosIdStatsOverallKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/stats/overall', params, keyArgs] as const
}

export function useGetApiV1VideosIdStatsOverall<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsOverallKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).stats.overall.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdStatsOverall<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsOverallKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).stats.overall.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdStatsUserAgentKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/stats/user-agent', params, keyArgs] as const
}

export function useGetApiV1VideosIdStatsUserAgent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsUserAgentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .stats['user-agent'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdStatsUserAgent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsUserAgentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .stats['user-agent'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdStatsRetentionKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/stats/retention', params] as const
}

export function useGetApiV1VideosIdStatsRetention<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsRetentionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .stats.retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdStatsRetention<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsRetentionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .stats.retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdStatsTimeseriesMetricKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/stats/timeseries/{metric}', params, params2, keyArgs] as const
}

export function useGetApiV1VideosIdStatsTimeseriesMetric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsTimeseriesMetricKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .stats.timeseries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdStatsTimeseriesMetric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStatsTimeseriesMetricKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .stats.timeseries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideosUploadKey() {
  return ['api', '/api/v1/videos/upload', 'POST'] as const
}

export function usePostApiV1VideosUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.videos.upload.post>[0]
      options?: Parameters<typeof client.api.v1.videos.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.videos.upload.post>[0]
        options?: Parameters<typeof client.api.v1.videos.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.videos.upload.post>[0]
            options?: Parameters<typeof client.api.v1.videos.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1VideosUploadResumableKey() {
  return ['api', '/api/v1/videos/upload-resumable', 'PUT'] as const
}

export function usePutApiV1VideosUploadResumable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[0]
      options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosUploadResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[0]
        options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[0]
            options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos['upload-resumable'].put(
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

export function getPostApiV1VideosUploadResumableKey() {
  return ['api', '/api/v1/videos/upload-resumable', 'POST'] as const
}

export function usePostApiV1VideosUploadResumable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[0]
      options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosUploadResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[0]
        options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[0]
            options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos['upload-resumable'].post(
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

export function getDeleteApiV1VideosUploadResumableKey() {
  return ['api', '/api/v1/videos/upload-resumable', 'DELETE'] as const
}

export function useDeleteApiV1VideosUploadResumable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[0]
      options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosUploadResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[0]
        options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[0]
            options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos['upload-resumable'].delete(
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

export function getPostApiV1VideosImportsKey() {
  return ['api', '/api/v1/videos/imports', 'POST'] as const
}

export function usePostApiV1VideosImports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.videos.imports.post>[0]
      options?: Parameters<typeof client.api.v1.videos.imports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.videos.imports.post>[0]
        options?: Parameters<typeof client.api.v1.videos.imports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.videos.imports.post>[0]
            options?: Parameters<typeof client.api.v1.videos.imports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos.imports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosImportsIdCancelKey() {
  return ['api', '/api/v1/videos/imports/{id}/cancel', 'POST'] as const
}

export function usePostApiV1VideosImportsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.imports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosImportsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos
          .imports(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosImportsIdRetryKey() {
  return ['api', '/api/v1/videos/imports/{id}/retry', 'POST'] as const
}

export function usePostApiV1VideosImportsIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.imports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosImportsIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos.imports>['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos
          .imports(params)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdImportRetryKey() {
  return ['api', '/api/v1/videos/{id}/import/retry', 'POST'] as const
}

export function usePostApiV1VideosIdImportRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdImportRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos>['import']['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .import.retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosImportsIdKey() {
  return ['api', '/api/v1/videos/imports/{id}', 'DELETE'] as const
}

export function useDeleteApiV1VideosImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.imports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosImportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos
          .imports(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosLiveKey() {
  return ['api', '/api/v1/videos/live', 'POST'] as const
}

export function usePostApiV1VideosLive<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.live.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.live.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.videos.live.post>[0]
      options?: Parameters<typeof client.api.v1.videos.live.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.videos.live.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.videos.live.post>[0]
        options?: Parameters<typeof client.api.v1.videos.live.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.videos.live.post>[0]
            options?: Parameters<typeof client.api.v1.videos.live.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos.live.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosLiveIdKey(
  params: Parameters<typeof client.api.v1.videos.live>[0],
) {
  return ['api', '/api/v1/videos/live/{id}', params] as const
}

export function useGetApiV1VideosLiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLiveIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.live(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosLiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLiveIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.live(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideosLiveIdKey() {
  return ['api', '/api/v1/videos/live/{id}', 'PUT'] as const
}

export function usePutApiV1VideosLiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosLiveIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos.live(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosLiveIdSessionsKey(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/live/{id}/sessions', params, keyArgs] as const
}

export function useGetApiV1VideosLiveIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLiveIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.live(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosLiveIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosLiveIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.live(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdLiveSessionKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/live-session', params] as const
}

export function useGetApiV1VideosIdLiveSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['live-session']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdLiveSessionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['live-session'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdLiveSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['live-session']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdLiveSessionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['live-session'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdSourceKey(params: Parameters<typeof client.api.v1.videos>[0]) {
  return ['api', '/api/v1/videos/{id}/source', params] as const
}

export function useGetApiV1VideosIdSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdSourceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).source.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdSourceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).source.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdSourceFileKey() {
  return ['api', '/api/v1/videos/{id}/source/file', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdSourceFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdSourceFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[1]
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
              ReturnType<typeof client.api.v1.videos>['source']['file']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos>['source']['file']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .source.file.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1VideosIdSourceReplaceResumableKey() {
  return ['api', '/api/v1/videos/{id}/source/replace-resumable', 'PUT'] as const
}

export function usePutApiV1VideosIdSourceReplaceResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdSourceReplaceResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .source['replace-resumable'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdSourceReplaceResumableKey() {
  return ['api', '/api/v1/videos/{id}/source/replace-resumable', 'POST'] as const
}

export function usePostApiV1VideosIdSourceReplaceResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdSourceReplaceResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .source['replace-resumable'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdSourceReplaceResumableKey() {
  return ['api', '/api/v1/videos/{id}/source/replace-resumable', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdSourceReplaceResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdSourceReplaceResumableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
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
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .source['replace-resumable'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeAbusesKey(
  options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/abuses', keyArgs] as const
}

export function useGetApiV1UsersMeAbuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeAbusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.abuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeAbuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeAbusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.abuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AbusesKey(options?: Parameters<typeof client.api.v1.abuses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/abuses', keyArgs] as const
}

export function useGetApiV1Abuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.abuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AbusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.abuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Abuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.abuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AbusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.abuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AbusesKey() {
  return ['api', '/api/v1/abuses', 'POST'] as const
}

export function usePostApiV1Abuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.abuses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.abuses.post>[0]
      options?: Parameters<typeof client.api.v1.abuses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AbusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.abuses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.abuses.post>[0]
        options?: Parameters<typeof client.api.v1.abuses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.abuses.post>[0]
            options?: Parameters<typeof client.api.v1.abuses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.abuses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1AbusesAbuseIdKey() {
  return ['api', '/api/v1/abuses/{abuseId}', 'PUT'] as const
}

export function usePutApiV1AbusesAbuseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AbusesAbuseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.abuses(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AbusesAbuseIdKey() {
  return ['api', '/api/v1/abuses/{abuseId}', 'DELETE'] as const
}

export function useDeleteApiV1AbusesAbuseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AbusesAbuseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.abuses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AbusesAbuseIdMessagesKey(
  params: Parameters<typeof client.api.v1.abuses>[0],
) {
  return ['api', '/api/v1/abuses/{abuseId}/messages', params] as const
}

export function useGetApiV1AbusesAbuseIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AbusesAbuseIdMessagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.abuses(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AbusesAbuseIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AbusesAbuseIdMessagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.abuses(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AbusesAbuseIdMessagesKey() {
  return ['api', '/api/v1/abuses/{abuseId}/messages', 'POST'] as const
}

export function usePostApiV1AbusesAbuseIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AbusesAbuseIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .abuses(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AbusesAbuseIdMessagesAbuseMessageIdKey() {
  return ['api', '/api/v1/abuses/{abuseId}/messages/{abuseMessageId}', 'DELETE'] as const
}

export function useDeleteApiV1AbusesAbuseIdMessagesAbuseMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AbusesAbuseIdMessagesAbuseMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .abuses(params)
          .messages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1VideosIdBlacklistKey() {
  return ['api', '/api/v1/videos/{id}/blacklist', 'PUT'] as const
}

export function usePutApiV1VideosIdBlacklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdBlacklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .blacklist.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdBlacklistKey() {
  return ['api', '/api/v1/videos/{id}/blacklist', 'POST'] as const
}

export function usePostApiV1VideosIdBlacklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdBlacklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .blacklist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdBlacklistKey() {
  return ['api', '/api/v1/videos/{id}/blacklist', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdBlacklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdBlacklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .blacklist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosBlacklistKey(
  options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/blacklist', keyArgs] as const
}

export function useGetApiV1VideosBlacklist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosBlacklistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.blacklist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosBlacklist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosBlacklistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.blacklist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdStoryboardsKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/storyboards', params] as const
}

export function useGetApiV1VideosIdStoryboards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStoryboardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).storyboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdStoryboards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdStoryboardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).storyboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdCaptionsKey(params: Parameters<typeof client.api.v1.videos>[0]) {
  return ['api', '/api/v1/videos/{id}/captions', params] as const
}

export function useGetApiV1VideosIdCaptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCaptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).captions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdCaptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCaptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).captions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideosIdCaptionsGenerateKey() {
  return ['api', '/api/v1/videos/{id}/captions/generate', 'POST'] as const
}

export function usePostApiV1VideosIdCaptionsGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdCaptionsGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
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
            body: Parameters<
              ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .captions.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1VideosIdCaptionsCaptionLanguageKey() {
  return ['api', '/api/v1/videos/{id}/captions/{captionLanguage}', 'PUT'] as const
}

export function usePutApiV1VideosIdCaptionsCaptionLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['captions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdCaptionsCaptionLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .captions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdCaptionsCaptionLanguageKey() {
  return ['api', '/api/v1/videos/{id}/captions/{captionLanguage}', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdCaptionsCaptionLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['captions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdCaptionsCaptionLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .captions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosIdChaptersKey(params: Parameters<typeof client.api.v1.videos>[0]) {
  return ['api', '/api/v1/videos/{id}/chapters', params] as const
}

export function useGetApiV1VideosIdChapters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdChaptersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).chapters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdChapters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdChaptersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).chapters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideosIdChaptersKey() {
  return ['api', '/api/v1/videos/{id}/chapters', 'PUT'] as const
}

export function usePutApiV1VideosIdChapters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdChaptersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .chapters.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosIdEmbedPrivacyKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/embed-privacy', params] as const
}

export function useGetApiV1VideosIdEmbedPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdEmbedPrivacyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['embed-privacy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdEmbedPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdEmbedPrivacyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['embed-privacy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideosIdEmbedPrivacyKey() {
  return ['api', '/api/v1/videos/{id}/embed-privacy', 'PUT'] as const
}

export function usePutApiV1VideosIdEmbedPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdEmbedPrivacyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['embed-privacy'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosIdEmbedPrivacyAllowedKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/embed-privacy/allowed', params, keyArgs] as const
}

export function useGetApiV1VideosIdEmbedPrivacyAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdEmbedPrivacyAllowedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['embed-privacy'].allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdEmbedPrivacyAllowed<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdEmbedPrivacyAllowedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['embed-privacy'].allowed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdPasswordsKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/passwords', params, keyArgs] as const
}

export function useGetApiV1VideosIdPasswords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdPasswordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdPasswords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdPasswordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos(params).passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideosIdPasswordsKey() {
  return ['api', '/api/v1/videos/{id}/passwords', 'PUT'] as const
}

export function usePutApiV1VideosIdPasswords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdPasswordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .passwords.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdPasswordsKey() {
  return ['api', '/api/v1/videos/{id}/passwords', 'POST'] as const
}

export function usePostApiV1VideosIdPasswords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdPasswordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .passwords.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdPasswordsPasswordIdKey() {
  return ['api', '/api/v1/videos/{id}/passwords/{passwordId}', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdPasswordsPasswordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdPasswordsPasswordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .passwords(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsKey(
  options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels', keyArgs] as const
}

export function useGetApiV1VideoChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsKey() {
  return ['api', '/api/v1/video-channels', 'POST'] as const
}

export function usePostApiV1VideoChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['video-channels']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['video-channels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['video-channels']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['video-channels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['video-channels']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['video-channels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsChannelHandleKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
) {
  return ['api', '/api/v1/video-channels/{channelHandle}', params] as const
}

export function useGetApiV1VideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-channels'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-channels'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideoChannelsChannelHandleKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}', 'PUT'] as const
}

export function usePutApiV1VideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideoChannelsChannelHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params).put(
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

export function getDeleteApiV1VideoChannelsChannelHandleKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}', 'DELETE'] as const
}

export function useDeleteApiV1VideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoChannelsChannelHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params).delete(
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

export function getGetApiV1VideoChannelsChannelHandleVideosKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/videos', params, keyArgs] as const
}

export function useGetApiV1VideoChannelsChannelHandleVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandleVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsChannelHandleActivitiesKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/activities', params, keyArgs] as const
}

export function useGetApiV1VideoChannelsChannelHandleActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandleActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsChannelHandleVideoPlaylistsKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/video-playlists', params, keyArgs] as const
}

export function useGetApiV1VideoChannelsChannelHandleVideoPlaylists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleVideoPlaylistsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params)['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandleVideoPlaylists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleVideoPlaylistsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params)['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsChannelHandleVideoPlaylistsReorderKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/video-playlists/reorder', 'POST'] as const
}

export function usePostApiV1VideoChannelsChannelHandleVideoPlaylistsReorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['video-channels']
            >['video-playlists']['reorder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsChannelHandleVideoPlaylistsReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['video-channels']
            >['video-playlists']['reorder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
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
            body: Parameters<
              ReturnType<
                (typeof client.api.v1)['video-channels']
              >['video-playlists']['reorder']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1)['video-channels']
              >['video-playlists']['reorder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params)[
          'video-playlists'
        ].reorder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsChannelHandleFollowersKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/followers', params, keyArgs] as const
}

export function useGetApiV1VideoChannelsChannelHandleFollowers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandleFollowers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsChannelHandleAvatarPickKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/avatar/pick', 'POST'] as const
}

export function usePostApiV1VideoChannelsChannelHandleAvatarPick<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsChannelHandleAvatarPickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params).avatar.pick.post(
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

export function getDeleteApiV1VideoChannelsChannelHandleAvatarKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/avatar', 'DELETE'] as const
}

export function useDeleteApiV1VideoChannelsChannelHandleAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoChannelsChannelHandleAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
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
              ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params).avatar.delete(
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

export function getPostApiV1VideoChannelsChannelHandleBannerPickKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/banner/pick', 'POST'] as const
}

export function usePostApiV1VideoChannelsChannelHandleBannerPick<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsChannelHandleBannerPickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params).banner.pick.post(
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

export function getDeleteApiV1VideoChannelsChannelHandleBannerKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/banner', 'DELETE'] as const
}

export function useDeleteApiV1VideoChannelsChannelHandleBanner<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoChannelsChannelHandleBannerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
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
              ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params).banner.delete(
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

export function getPostApiV1VideoChannelsChannelHandleImportVideosKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/import-videos', 'POST'] as const
}

export function usePostApiV1VideoChannelsChannelHandleImportVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsChannelHandleImportVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params)['import-videos'].post(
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

export function getPostApiV1VideoChannelSyncsKey() {
  return ['api', '/api/v1/video-channel-syncs', 'POST'] as const
}

export function usePostApiV1VideoChannelSyncs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelSyncsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channel-syncs'].post(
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

export function getDeleteApiV1VideoChannelSyncsChannelSyncIdKey() {
  return ['api', '/api/v1/video-channel-syncs/{channelSyncId}', 'DELETE'] as const
}

export function useDeleteApiV1VideoChannelSyncsChannelSyncId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channel-syncs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoChannelSyncsChannelSyncIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[1]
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
              ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channel-syncs'](params).delete(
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

export function getPostApiV1VideoChannelSyncsChannelSyncIdSyncKey() {
  return ['api', '/api/v1/video-channel-syncs/{channelSyncId}/sync', 'POST'] as const
}

export function usePostApiV1VideoChannelSyncsChannelSyncIdSync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channel-syncs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelSyncsChannelSyncIdSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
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
              ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channel-syncs'](params).sync.post(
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

export function getGetApiV1PlayerSettingsVideosIdKey(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/player-settings/videos/{id}', params, keyArgs] as const
}

export function useGetApiV1PlayerSettingsVideosId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlayerSettingsVideosIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['player-settings']
          .videos(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PlayerSettingsVideosId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlayerSettingsVideosIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['player-settings']
          .videos(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PlayerSettingsVideosIdKey() {
  return ['api', '/api/v1/player-settings/videos/{id}', 'PUT'] as const
}

export function usePutApiV1PlayerSettingsVideosId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PlayerSettingsVideosIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['player-settings']
          .videos(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PlayerSettingsVideoChannelsChannelHandleKey(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/player-settings/video-channels/{channelHandle}', params, keyArgs] as const
}

export function useGetApiV1PlayerSettingsVideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlayerSettingsVideoChannelsChannelHandleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['player-settings']
          ['video-channels'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PlayerSettingsVideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlayerSettingsVideoChannelsChannelHandleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['player-settings']
          ['video-channels'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PlayerSettingsVideoChannelsChannelHandleKey() {
  return ['api', '/api/v1/player-settings/video-channels/{channelHandle}', 'PUT'] as const
}

export function usePutApiV1PlayerSettingsVideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PlayerSettingsVideoChannelsChannelHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['player-settings']
          ['video-channels'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoPlaylistsPrivaciesKey() {
  return ['api', '/api/v1/video-playlists/privacies'] as const
}

export function useGetApiV1VideoPlaylistsPrivacies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-playlists']['privacies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsPrivaciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-playlists'].privacies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoPlaylistsPrivacies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-playlists']['privacies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsPrivaciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-playlists'].privacies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideoPlaylistsKey(
  options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-playlists', keyArgs] as const
}

export function useGetApiV1VideoPlaylists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoPlaylists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoPlaylistsKey() {
  return ['api', '/api/v1/video-playlists', 'POST'] as const
}

export function usePostApiV1VideoPlaylists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['video-playlists']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['video-playlists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoPlaylistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['video-playlists']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['video-playlists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['video-playlists']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['video-playlists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoPlaylistsPlaylistIdKey(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
) {
  return ['api', '/api/v1/video-playlists/{playlistId}', params] as const
}

export function useGetApiV1VideoPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsPlaylistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-playlists'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsPlaylistIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['video-playlists'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VideoPlaylistsPlaylistIdKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}', 'PUT'] as const
}

export function usePutApiV1VideoPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideoPlaylistsPlaylistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'](params).put(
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

export function getDeleteApiV1VideoPlaylistsPlaylistIdKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}', 'DELETE'] as const
}

export function useDeleteApiV1VideoPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoPlaylistsPlaylistIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'](params).delete(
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

export function getGetApiV1VideoPlaylistsPlaylistIdVideosKey(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-playlists/{playlistId}/videos', params, keyArgs] as const
}

export function useGetApiV1VideoPlaylistsPlaylistIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsPlaylistIdVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-playlists'](params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoPlaylistsPlaylistIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoPlaylistsPlaylistIdVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-playlists'](params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoPlaylistsPlaylistIdVideosKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}/videos', 'POST'] as const
}

export function usePostApiV1VideoPlaylistsPlaylistIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoPlaylistsPlaylistIdVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'](params).videos.post(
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

export function getPostApiV1VideoPlaylistsPlaylistIdVideosReorderKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}/videos/reorder', 'POST'] as const
}

export function usePostApiV1VideoPlaylistsPlaylistIdVideosReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoPlaylistsPlaylistIdVideosReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'](params).videos.reorder.post(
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

export function getPutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}', 'PUT'] as const
}

export function usePutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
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
            body: Parameters<
              ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'](params)
          .videos(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdKey() {
  return [
    'api',
    '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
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
              ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-playlists'](params)
          .videos(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeVideoPlaylistsVideosExistKey(
  options: Parameters<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/video-playlists/videos-exist', keyArgs] as const
}

export function useGetApiV1UsersMeVideoPlaylistsVideosExist<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideoPlaylistsVideosExistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.users.me['video-playlists']['videos-exist'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeVideoPlaylistsVideosExist<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeVideoPlaylistsVideosExistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.users.me['video-playlists']['videos-exist'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameVideoPlaylistsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/video-playlists', params, keyArgs] as const
}

export function useGetApiV1AccountsNameVideoPlaylists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideoPlaylistsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          ['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsNameVideoPlaylists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideoPlaylistsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          ['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameVideoChannelsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/video-channels', params, keyArgs] as const
}

export function useGetApiV1AccountsNameVideoChannels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideoChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          ['video-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsNameVideoChannels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideoChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          ['video-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameVideoChannelSyncsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/video-channel-syncs', params, keyArgs] as const
}

export function useGetApiV1AccountsNameVideoChannelSyncs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideoChannelSyncsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          ['video-channel-syncs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsNameVideoChannelSyncs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameVideoChannelSyncsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .accounts(params)
          ['video-channel-syncs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AccountsNameRatingsKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/ratings', params, keyArgs] as const
}

export function useGetApiV1AccountsNameRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameRatingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AccountsNameRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AccountsNameRatingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.accounts(params).ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdCommentThreadsKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/comment-threads', params, keyArgs] as const
}

export function useGetApiV1VideosIdCommentThreads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCommentThreadsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['comment-threads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdCommentThreads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCommentThreadsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['comment-threads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideosIdCommentThreadsKey() {
  return ['api', '/api/v1/videos/{id}/comment-threads', 'POST'] as const
}

export function usePostApiV1VideosIdCommentThreads<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdCommentThreadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.videos>['comment-threads']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['comment-threads'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideosIdCommentThreadsThreadIdKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/videos/{id}/comment-threads/{threadId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1VideosIdCommentThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCommentThreadsThreadIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['comment-threads'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdCommentThreadsThreadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCommentThreadsThreadIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['comment-threads'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosIdCommentsCommentIdRepliesKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/videos/{id}/comments/{commentId}/replies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1VideosIdCommentsCommentIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCommentsCommentIdRepliesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .comments(params2)
          .replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosIdCommentsCommentIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosIdCommentsCommentIdRepliesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .videos(params)
          .comments(params2)
          .replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VideosCommentsKey(
  options?: Parameters<typeof client.api.v1.videos.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/comments', keyArgs] as const
}

export function useGetApiV1VideosComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideosComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.videos.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideosCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.videos.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideosIdCommentsCommentIdKey() {
  return ['api', '/api/v1/videos/{id}/comments/{commentId}', 'POST'] as const
}

export function usePostApiV1VideosIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .comments(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdCommentsCommentIdKey() {
  return ['api', '/api/v1/videos/{id}/comments/{commentId}', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .comments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdCommentsCommentIdApproveKey() {
  return ['api', '/api/v1/videos/{id}/comments/{commentId}/approve', 'POST'] as const
}

export function usePostApiV1VideosIdCommentsCommentIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdCommentsCommentIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .comments(params2)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1VideosIdRateKey() {
  return ['api', '/api/v1/videos/{id}/rate', 'PUT'] as const
}

export function usePutApiV1VideosIdRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VideosIdRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos(params).rate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdHlsKey() {
  return ['api', '/api/v1/videos/{id}/hls', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdHls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdHlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.videos(params).hls.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideosIdWebVideosKey() {
  return ['api', '/api/v1/videos/{id}/web-videos', 'DELETE'] as const
}

export function useDeleteApiV1VideosIdWebVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VideosIdWebVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          ['web-videos'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideosIdTranscodingKey() {
  return ['api', '/api/v1/videos/{id}/transcoding', 'POST'] as const
}

export function usePostApiV1VideosIdTranscoding<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideosIdTranscodingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .videos(params)
          .transcoding.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SearchVideosKey(
  options: Parameters<typeof client.api.v1.search.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/videos', keyArgs] as const
}

export function useGetApiV1SearchVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.search.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SearchVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.search.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SearchVideoChannelsKey(
  options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/video-channels', keyArgs] as const
}

export function useGetApiV1SearchVideoChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchVideoChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search['video-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SearchVideoChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchVideoChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search['video-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SearchVideoPlaylistsKey(
  options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/video-playlists', keyArgs] as const
}

export function useGetApiV1SearchVideoPlaylists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchVideoPlaylistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SearchVideoPlaylists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SearchVideoPlaylistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.search['video-playlists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BlocklistStatusKey(
  options?: Parameters<typeof client.api.v1.blocklist.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/blocklist/status', keyArgs] as const
}

export function useGetApiV1BlocklistStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.blocklist.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BlocklistStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.blocklist.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BlocklistStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.blocklist.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BlocklistStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.blocklist.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersMeBlocklistAccountsKey(
  options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/blocklist/accounts', keyArgs] as const
}

export function useGetApiV1UsersMeBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeBlocklistAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.blocklist.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeBlocklistAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.blocklist.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersMeBlocklistAccountsKey() {
  return ['api', '/api/v1/users/me/blocklist/accounts', 'POST'] as const
}

export function usePostApiV1UsersMeBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeBlocklistAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[0]
        options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[0]
            options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.blocklist.accounts.post(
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

export function getDeleteApiV1UsersMeBlocklistAccountsAccountNameKey() {
  return ['api', '/api/v1/users/me/blocklist/accounts/{accountName}', 'DELETE'] as const
}

export function useDeleteApiV1UsersMeBlocklistAccountsAccountName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.blocklist.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersMeBlocklistAccountsAccountNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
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
              ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.blocklist
          .accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersMeBlocklistServersKey(
  options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/blocklist/servers', keyArgs] as const
}

export function useGetApiV1UsersMeBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeBlocklistServersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.blocklist.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersMeBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersMeBlocklistServersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.me.blocklist.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersMeBlocklistServersKey() {
  return ['api', '/api/v1/users/me/blocklist/servers', 'POST'] as const
}

export function usePostApiV1UsersMeBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersMeBlocklistServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[0]
        options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[0]
            options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.blocklist.servers.post(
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

export function getDeleteApiV1UsersMeBlocklistServersHostKey() {
  return ['api', '/api/v1/users/me/blocklist/servers/{host}', 'DELETE'] as const
}

export function useDeleteApiV1UsersMeBlocklistServersHost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.blocklist.servers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersMeBlocklistServersHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']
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
              ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.me.blocklist
          .servers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerBlocklistAccountsKey(
  options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/accounts', keyArgs] as const
}

export function useGetApiV1ServerBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.blocklist.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.blocklist.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerBlocklistAccountsKey() {
  return ['api', '/api/v1/server/blocklist/accounts', 'POST'] as const
}

export function usePostApiV1ServerBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[0]
      options?: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerBlocklistAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[0]
        options?: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[0]
            options?: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.blocklist.accounts.post(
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

export function getDeleteApiV1ServerBlocklistAccountsAccountNameKey() {
  return ['api', '/api/v1/server/blocklist/accounts/{accountName}', 'DELETE'] as const
}

export function useDeleteApiV1ServerBlocklistAccountsAccountName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.blocklist.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ServerBlocklistAccountsAccountNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']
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
              ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.blocklist
          .accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerBlocklistServersKey(
  options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/servers', keyArgs] as const
}

export function useGetApiV1ServerBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistServersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.blocklist.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistServersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.blocklist.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerBlocklistServersKey() {
  return ['api', '/api/v1/server/blocklist/servers', 'POST'] as const
}

export function usePostApiV1ServerBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.blocklist.servers.post>[0]
      options?: Parameters<typeof client.api.v1.server.blocklist.servers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerBlocklistServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.blocklist.servers.post>[0]
        options?: Parameters<typeof client.api.v1.server.blocklist.servers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.blocklist.servers.post>[0]
            options?: Parameters<typeof client.api.v1.server.blocklist.servers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.blocklist.servers.post(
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

export function getDeleteApiV1ServerBlocklistServersHostKey() {
  return ['api', '/api/v1/server/blocklist/servers/{host}', 'DELETE'] as const
}

export function useDeleteApiV1ServerBlocklistServersHost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.blocklist.servers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ServerBlocklistServersHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[1]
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
              ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.blocklist
          .servers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerBlocklistSubscriptionsKey(
  options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/subscriptions', keyArgs] as const
}

export function useGetApiV1ServerBlocklistSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.server.blocklist.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerBlocklistSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.server.blocklist.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerBlocklistSubscriptionsKey() {
  return ['api', '/api/v1/server/blocklist/subscriptions', 'POST'] as const
}

export function usePostApiV1ServerBlocklistSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerBlocklistSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[0]
        options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.blocklist.subscriptions.post(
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

export function getDeleteApiV1ServerBlocklistSubscriptionsIdKey() {
  return ['api', '/api/v1/server/blocklist/subscriptions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ServerBlocklistSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.blocklist.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ServerBlocklistSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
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
              ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.blocklist
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerBlocklistPublicLogKey(
  options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/public-log', keyArgs] as const
}

export function useGetApiV1ServerBlocklistPublicLog<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistPublicLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.server.blocklist['public-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerBlocklistPublicLog<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerBlocklistPublicLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.server.blocklist['public-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ServerRedundancyHostKey() {
  return ['api', '/api/v1/server/redundancy/{host}', 'PUT'] as const
}

export function usePutApiV1ServerRedundancyHost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.redundancy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ServerRedundancyHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server
          .redundancy(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerRedundancyVideosKey(
  options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/redundancy/videos', keyArgs] as const
}

export function useGetApiV1ServerRedundancyVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerRedundancyVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.redundancy.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerRedundancyVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerRedundancyVideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.redundancy.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerRedundancyVideosKey() {
  return ['api', '/api/v1/server/redundancy/videos', 'POST'] as const
}

export function usePostApiV1ServerRedundancyVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.redundancy.videos.post>[0]
      options?: Parameters<typeof client.api.v1.server.redundancy.videos.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerRedundancyVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.redundancy.videos.post>[0]
        options?: Parameters<typeof client.api.v1.server.redundancy.videos.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.redundancy.videos.post>[0]
            options?: Parameters<typeof client.api.v1.server.redundancy.videos.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.redundancy.videos.post(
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

export function getDeleteApiV1ServerRedundancyVideosRedundancyIdKey() {
  return ['api', '/api/v1/server/redundancy/videos/{redundancyId}', 'DELETE'] as const
}

export function useDeleteApiV1ServerRedundancyVideosRedundancyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.server.redundancy.videos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ServerRedundancyVideosRedundancyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[1]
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
              ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.redundancy
          .videos(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerStatsKey() {
  return ['api', '/api/v1/server/stats'] as const
}

export function useGetApiV1ServerStats<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServerStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerStats<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServerStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerContactKey() {
  return ['api', '/api/v1/server/contact', 'POST'] as const
}

export function usePostApiV1ServerContact<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.contact.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.contact.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.contact.post>[0]
      options?: Parameters<typeof client.api.v1.server.contact.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.contact.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.contact.post>[0]
        options?: Parameters<typeof client.api.v1.server.contact.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.contact.post>[0]
            options?: Parameters<typeof client.api.v1.server.contact.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.contact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerDebugKey() {
  return ['api', '/api/v1/server/debug'] as const
}

export function useGetApiV1ServerDebug<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.debug.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServerDebugKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.debug.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerDebug<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.debug.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServerDebugKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.debug.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ServerDebugRunCommandKey() {
  return ['api', '/api/v1/server/debug/run-command', 'POST'] as const
}

export function usePostApiV1ServerDebugRunCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[0]
      options?: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerDebugRunCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[0]
        options?: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[0]
            options?: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.debug['run-command'].post(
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

export function getPostApiV1ServerLogsClientKey() {
  return ['api', '/api/v1/server/logs/client', 'POST'] as const
}

export function usePostApiV1ServerLogsClient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.server.logs.client.post>[0]
      options?: Parameters<typeof client.api.v1.server.logs.client.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ServerLogsClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.server.logs.client.post>[0]
        options?: Parameters<typeof client.api.v1.server.logs.client.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.server.logs.client.post>[0]
            options?: Parameters<typeof client.api.v1.server.logs.client.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.server.logs.client.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ServerLogsKey() {
  return ['api', '/api/v1/server/logs'] as const
}

export function useGetApiV1ServerLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServerLogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.server.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServerLogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ServerAuditLogsKey(
  options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/audit-logs', keyArgs] as const
}

export function useGetApiV1ServerAuditLogs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerAuditLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server['audit-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ServerAuditLogs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServerAuditLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.server['audit-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PluginsKey(options?: Parameters<typeof client.api.v1.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plugins', keyArgs] as const
}

export function useGetApiV1Plugins<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Plugins<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PluginsAvailableKey(
  options?: Parameters<typeof client.api.v1.plugins.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plugins/available', keyArgs] as const
}

export function useGetApiV1PluginsAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.plugins.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plugins.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PluginsAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.plugins.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsAvailableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plugins.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PluginsInstallKey() {
  return ['api', '/api/v1/plugins/install', 'POST'] as const
}

export function usePostApiV1PluginsInstall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.plugins.install.post>[0]
      options?: Parameters<typeof client.api.v1.plugins.install.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PluginsInstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.plugins.install.post>[0]
        options?: Parameters<typeof client.api.v1.plugins.install.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.plugins.install.post>[0]
            options?: Parameters<typeof client.api.v1.plugins.install.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plugins.install.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PluginsUpdateKey() {
  return ['api', '/api/v1/plugins/update', 'POST'] as const
}

export function usePostApiV1PluginsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.plugins.update.post>[0]
      options?: Parameters<typeof client.api.v1.plugins.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PluginsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.plugins.update.post>[0]
        options?: Parameters<typeof client.api.v1.plugins.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.plugins.update.post>[0]
            options?: Parameters<typeof client.api.v1.plugins.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plugins.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PluginsUninstallKey() {
  return ['api', '/api/v1/plugins/uninstall', 'POST'] as const
}

export function usePostApiV1PluginsUninstall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.plugins.uninstall.post>[0]
      options?: Parameters<typeof client.api.v1.plugins.uninstall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PluginsUninstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.plugins.uninstall.post>[0]
        options?: Parameters<typeof client.api.v1.plugins.uninstall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.plugins.uninstall.post>[0]
            options?: Parameters<typeof client.api.v1.plugins.uninstall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plugins.uninstall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PluginsNpmNameKey(params: Parameters<typeof client.api.v1.plugins>[0]) {
  return ['api', '/api/v1/plugins/{npmName}', params] as const
}

export function useGetApiV1PluginsNpmName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsNpmNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plugins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PluginsNpmName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsNpmNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plugins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PluginsNpmNameSettingsKey() {
  return ['api', '/api/v1/plugins/{npmName}/settings', 'PUT'] as const
}

export function usePutApiV1PluginsNpmNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PluginsNpmNameSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .plugins(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PluginsNpmNamePublicSettingsKey(
  params: Parameters<typeof client.api.v1.plugins>[0],
) {
  return ['api', '/api/v1/plugins/{npmName}/public-settings', params] as const
}

export function useGetApiV1PluginsNpmNamePublicSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsNpmNamePublicSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .plugins(params)
          ['public-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PluginsNpmNamePublicSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsNpmNamePublicSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .plugins(params)
          ['public-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PluginsNpmNameRegisteredSettingsKey(
  params: Parameters<typeof client.api.v1.plugins>[0],
) {
  return ['api', '/api/v1/plugins/{npmName}/registered-settings', params] as const
}

export function useGetApiV1PluginsNpmNameRegisteredSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsNpmNameRegisteredSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .plugins(params)
          ['registered-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PluginsNpmNameRegisteredSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PluginsNpmNameRegisteredSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .plugins(params)
          ['registered-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MetricsPlaybackKey() {
  return ['api', '/api/v1/metrics/playback', 'POST'] as const
}

export function usePostApiV1MetricsPlayback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.metrics.playback.post>[0]
      options?: Parameters<typeof client.api.v1.metrics.playback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MetricsPlaybackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.metrics.playback.post>[0]
        options?: Parameters<typeof client.api.v1.metrics.playback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.metrics.playback.post>[0]
            options?: Parameters<typeof client.api.v1.metrics.playback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.metrics.playback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersRegistrationTokensGenerateKey() {
  return ['api', '/api/v1/runners/registration-tokens/generate', 'POST'] as const
}

export function usePostApiV1RunnersRegistrationTokensGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersRegistrationTokensGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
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
              (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners['registration-tokens'].generate.post(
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

export function getDeleteApiV1RunnersRegistrationTokensRegistrationTokenIdKey() {
  return ['api', '/api/v1/runners/registration-tokens/{registrationTokenId}', 'DELETE'] as const
}

export function useDeleteApiV1RunnersRegistrationTokensRegistrationTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.runners)['registration-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RunnersRegistrationTokensRegistrationTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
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
              ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners['registration-tokens'](params).delete(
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

export function getGetApiV1RunnersRegistrationTokensKey(
  options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/runners/registration-tokens', keyArgs] as const
}

export function useGetApiV1RunnersRegistrationTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RunnersRegistrationTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.runners['registration-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RunnersRegistrationTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RunnersRegistrationTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.runners['registration-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RunnersRegisterKey() {
  return ['api', '/api/v1/runners/register', 'POST'] as const
}

export function usePostApiV1RunnersRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.runners.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.runners.register.post>[0]
      options?: Parameters<typeof client.api.v1.runners.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.runners.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.runners.register.post>[0]
        options?: Parameters<typeof client.api.v1.runners.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.runners.register.post>[0]
            options?: Parameters<typeof client.api.v1.runners.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersUnregisterKey() {
  return ['api', '/api/v1/runners/unregister', 'POST'] as const
}

export function usePostApiV1RunnersUnregister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.runners.unregister.post>[0]
      options?: Parameters<typeof client.api.v1.runners.unregister.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersUnregisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.runners.unregister.post>[0]
        options?: Parameters<typeof client.api.v1.runners.unregister.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.runners.unregister.post>[0]
            options?: Parameters<typeof client.api.v1.runners.unregister.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners.unregister.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RunnersRunnerIdKey() {
  return ['api', '/api/v1/runners/{runnerId}', 'DELETE'] as const
}

export function useDeleteApiV1RunnersRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RunnersRunnerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RunnersKey(options?: Parameters<typeof client.api.v1.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/runners', keyArgs] as const
}

export function useGetApiV1Runners<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.runners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.runners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Runners<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.runners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.runners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsRequestKey() {
  return ['api', '/api/v1/runners/jobs/request', 'POST'] as const
}

export function usePostApiV1RunnersJobsRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.runners.jobs.request.post>[0]
      options?: Parameters<typeof client.api.v1.runners.jobs.request.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.runners.jobs.request.post>[0]
        options?: Parameters<typeof client.api.v1.runners.jobs.request.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.runners.jobs.request.post>[0]
            options?: Parameters<typeof client.api.v1.runners.jobs.request.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners.jobs.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDAcceptKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/accept', 'POST'] as const
}

export function usePostApiV1RunnersJobsJobUUIDAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDAbortKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/abort', 'POST'] as const
}

export function usePostApiV1RunnersJobsJobUUIDAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .abort.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDUpdateKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/update', 'POST'] as const
}

export function usePostApiV1RunnersJobsJobUUIDUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDErrorKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/error', 'POST'] as const
}

export function usePostApiV1RunnersJobsJobUUIDError<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDErrorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .error.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDSuccessKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/success', 'POST'] as const
}

export function usePostApiV1RunnersJobsJobUUIDSuccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDSuccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.runners.jobs>['success']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .success.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/max-quality/audio',
    'POST',
  ] as const
}

export function usePostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
        >['max-quality']['audio']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['max-quality']['audio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['audio']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['audio']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['max-quality']['audio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['audio']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['audio']['post']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['max-quality']['audio']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['max-quality']['audio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .files.videos(params2)
          ['max-quality'].audio.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/max-quality',
    'POST',
  ] as const
}

export function usePostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
        >['max-quality']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['max-quality']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['max-quality']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['max-quality']['post']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['max-quality']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['max-quality']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .files.videos(params2)
          ['max-quality'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/thumbnails/max-quality',
    'POST',
  ] as const
}

export function usePostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
        >['thumbnails']['max-quality']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['thumbnails']['max-quality']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['thumbnails']['max-quality']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['thumbnails']['max-quality']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['thumbnails']['max-quality']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['thumbnails']['max-quality']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['thumbnails']['max-quality']['post']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['thumbnails']['max-quality']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['thumbnails']['max-quality']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .files.videos(params2)
          .thumbnails['max-quality'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/previews/max-quality',
    'POST',
  ] as const
}

export function usePostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
        >['previews']['max-quality']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['previews']['max-quality']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['previews']['max-quality']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['previews']['max-quality']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['previews']['max-quality']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['previews']['max-quality']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['previews']['max-quality']['post']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['previews']['max-quality']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['previews']['max-quality']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .files.videos(params2)
          .previews['max-quality'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/studio/task-files/{filename}',
    'POST',
  ] as const
}

export function usePostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
          >['studio']['task-files']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
    >['studio']['task-files']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['studio']['task-files']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['studio']['task-files']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['studio']['task-files']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
              >['studio']['task-files']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['studio']['task-files']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
            >['studio']['task-files']
          >['post']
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
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
                >['studio']['task-files']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
                >['studio']['task-files']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .files.videos(params2)
          .studio['task-files'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RunnersJobsJobUUIDCancelKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/cancel', 'POST'] as const
}

export function usePostApiV1RunnersJobsJobUUIDCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RunnersJobsJobUUIDCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RunnersJobsJobUUIDKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}', 'DELETE'] as const
}

export function useDeleteApiV1RunnersJobsJobUUID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RunnersJobsJobUUIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.runners
          .jobs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RunnersJobsKey(
  options?: Parameters<typeof client.api.v1.runners.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/runners/jobs', keyArgs] as const
}

export function useGetApiV1RunnersJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.runners.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RunnersJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.runners.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RunnersJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.runners.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RunnersJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.runners.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsKey(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0],
) {
  return ['api', '/api/v1/automatic-tags/policies/accounts/{accountName}/comments', params] as const
}

export function useGetApiV1AutomaticTagsPoliciesAccountsAccountNameComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1)['automatic-tags']['policies']['accounts']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['accounts']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.api.v1)['automatic-tags']['policies']['accounts']
      >['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['accounts']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['automatic-tags'].policies
          .accounts(params)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AutomaticTagsPoliciesAccountsAccountNameComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1)['automatic-tags']['policies']['accounts']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['accounts']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.api.v1)['automatic-tags']['policies']['accounts']
      >['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['accounts']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['automatic-tags'].policies
          .accounts(params)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsKey() {
  return ['api', '/api/v1/automatic-tags/policies/accounts/{accountName}/comments', 'PUT'] as const
}

export function usePutApiV1AutomaticTagsPoliciesAccountsAccountNameComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1)['automatic-tags']['policies']['accounts']
        >['comments']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['accounts']
            >['comments']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['accounts']
          >['comments']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['accounts']
          >['comments']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['accounts']
            >['comments']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['accounts']
          >['comments']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['accounts']
          >['comments']['put']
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
            body: Parameters<
              ReturnType<
                (typeof client.api.v1)['automatic-tags']['policies']['accounts']
              >['comments']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1)['automatic-tags']['policies']['accounts']
              >['comments']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['automatic-tags'].policies
          .accounts(params)
          .comments.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AutomaticTagsAccountsAccountNameAvailableKey(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['accounts']>[0],
) {
  return ['api', '/api/v1/automatic-tags/accounts/{accountName}/available', params] as const
}

export function useGetApiV1AutomaticTagsAccountsAccountNameAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsAccountsAccountNameAvailableKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['automatic-tags']
          .accounts(params)
          .available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AutomaticTagsAccountsAccountNameAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsAccountsAccountNameAvailableKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['automatic-tags']
          .accounts(params)
          .available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AutomaticTagsServerAvailableKey() {
  return ['api', '/api/v1/automatic-tags/server/available'] as const
}

export function useGetApiV1AutomaticTagsServerAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsServerAvailableKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['automatic-tags'].server.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AutomaticTagsServerAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsServerAvailableKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['automatic-tags'].server.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AutomaticTagsPoliciesServerVideosKey() {
  return ['api', '/api/v1/automatic-tags/policies/server/videos'] as const
}

export function useGetApiV1AutomaticTagsPoliciesServerVideos<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsPoliciesServerVideosKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['automatic-tags'].policies.server.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AutomaticTagsPoliciesServerVideos<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AutomaticTagsPoliciesServerVideosKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['automatic-tags'].policies.server.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AutomaticTagsPoliciesServerVideosKey() {
  return ['api', '/api/v1/automatic-tags/policies/server/videos', 'PUT'] as const
}

export function usePutApiV1AutomaticTagsPoliciesServerVideos<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AutomaticTagsPoliciesServerVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
        >[0]
        options?: Parameters<
          (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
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
            body: Parameters<
              (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['automatic-tags'].policies.server.videos.put(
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

export function getGetApiV1WatchedWordsAccountsAccountNameListsKey(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
) {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists', params] as const
}

export function useGetApiV1WatchedWordsAccountsAccountNameLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsAccountsAccountNameListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchedWordsAccountsAccountNameLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsAccountsAccountNameListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WatchedWordsAccountsAccountNameListsKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists', 'POST'] as const
}

export function usePostApiV1WatchedWordsAccountsAccountNameLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WatchedWordsAccountsAccountNameListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1WatchedWordsAccountsAccountNameListsListIdKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists/{listId}', 'PUT'] as const
}

export function usePutApiV1WatchedWordsAccountsAccountNameListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1WatchedWordsAccountsAccountNameListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['put']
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
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .lists(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1WatchedWordsAccountsAccountNameListsListIdKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists/{listId}', 'DELETE'] as const
}

export function useDeleteApiV1WatchedWordsAccountsAccountNameListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WatchedWordsAccountsAccountNameListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WatchedWordsServerListsKey() {
  return ['api', '/api/v1/watched-words/server/lists'] as const
}

export function useGetApiV1WatchedWordsServerLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsServerListsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['watched-words'].server.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchedWordsServerLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsServerListsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['watched-words'].server.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WatchedWordsServerListsKey() {
  return ['api', '/api/v1/watched-words/server/lists', 'POST'] as const
}

export function usePostApiV1WatchedWordsServerLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WatchedWordsServerListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1)['watched-words']['server']['lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words'].server.lists.post(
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

export function getPutApiV1WatchedWordsServerListsListIdKey() {
  return ['api', '/api/v1/watched-words/server/lists/{listId}', 'PUT'] as const
}

export function usePutApiV1WatchedWordsServerListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1WatchedWordsServerListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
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
            body: Parameters<
              ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words'].server
          .lists(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1WatchedWordsServerListsListIdKey() {
  return ['api', '/api/v1/watched-words/server/lists/{listId}', 'DELETE'] as const
}

export function useDeleteApiV1WatchedWordsServerListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WatchedWordsServerListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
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
              ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words'].server
          .lists(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WatchedWordsAccountsAccountNameSubscriptionsKey(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/watched-words/accounts/{accountName}/subscriptions',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1WatchedWordsAccountsAccountNameSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsAccountsAccountNameSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchedWordsAccountsAccountNameSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsAccountsAccountNameSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WatchedWordsAccountsAccountNameSubscriptionsKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/subscriptions', 'POST'] as const
}

export function usePostApiV1WatchedWordsAccountsAccountNameSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WatchedWordsAccountsAccountNameSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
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
            body: Parameters<
              ReturnType<
                (typeof client.api.v1)['watched-words']['accounts']
              >['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1)['watched-words']['accounts']
              >['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdKey() {
  return [
    'api',
    '/api/v1/watched-words/accounts/{accountName}/subscriptions/{id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words']
          .accounts(params)
          .subscriptions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WatchedWordsServerSubscriptionsKey(
  options?: Parameters<
    (typeof client.api.v1)['watched-words']['server']['subscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/watched-words/server/subscriptions', keyArgs] as const
}

export function useGetApiV1WatchedWordsServerSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsServerSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['watched-words'].server.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchedWordsServerSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchedWordsServerSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['watched-words'].server.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WatchedWordsServerSubscriptionsKey() {
  return ['api', '/api/v1/watched-words/server/subscriptions', 'POST'] as const
}

export function usePostApiV1WatchedWordsServerSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WatchedWordsServerSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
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
            body: Parameters<
              (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words'].server.subscriptions.post(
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

export function getDeleteApiV1WatchedWordsServerSubscriptionsIdKey() {
  return ['api', '/api/v1/watched-words/server/subscriptions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1WatchedWordsServerSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['server']['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WatchedWordsServerSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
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
              ReturnType<
                (typeof client.api.v1)['watched-words']['server']['subscriptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1)['watched-words']['server']['subscriptions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['watched-words'].server
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientConfigUpdateLanguageKey() {
  return ['api', '/api/v1/client-config/update-language', 'POST'] as const
}

export function usePostApiV1ClientConfigUpdateLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientConfigUpdateLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1)['client-config']['update-language']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['client-config']['update-language'].post(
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

export function getPostApiV1ClientConfigUpdateInterfaceLanguageKey() {
  return ['api', '/api/v1/client-config/update-interface-language', 'POST'] as const
}

export function usePostApiV1ClientConfigUpdateInterfaceLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1)['client-config']['update-interface-language']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['client-config']['update-interface-language']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientConfigUpdateInterfaceLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1)['client-config']['update-interface-language']['post']
        >[0]
        options?: Parameters<
          (typeof client.api.v1)['client-config']['update-interface-language']['post']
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
            body: Parameters<
              (typeof client.api.v1)['client-config']['update-interface-language']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['client-config']['update-interface-language']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['client-config'][
          'update-interface-language'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VideoChannelsChannelHandleCollaboratorsKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
) {
  return ['api', '/api/v1/video-channels/{channelHandle}/collaborators', params] as const
}

export function useGetApiV1VideoChannelsChannelHandleCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleCollaboratorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VideoChannelsChannelHandleCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VideoChannelsChannelHandleCollaboratorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1['video-channels'](params).collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsInviteKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/collaborators/invite', 'POST'] as const
}

export function usePostApiV1VideoChannelsChannelHandleCollaboratorsInvite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoChannelsChannelHandleCollaboratorsInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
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
            body: Parameters<
              ReturnType<
                (typeof client.api.v1)['video-channels']
              >['collaborators']['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1)['video-channels']
              >['collaborators']['invite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](
          params,
        ).collaborators.invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptKey() {
  return [
    'api',
    '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}/accept',
    'POST',
  ] as const
}

export function usePostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
        >['accept']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
            >['accept']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
            >['accept']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['accept']['post']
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
              ReturnType<
                ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
              >['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
              >['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params)
          .collaborators(params2)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectKey() {
  return [
    'api',
    '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}/reject',
    'POST',
  ] as const
}

export function usePostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
        >['reject']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
            >['reject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['reject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
            >['reject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['reject']['post']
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
              ReturnType<
                ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
              >['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
              >['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params)
          .collaborators(params2)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdKey() {
  return [
    'api',
    '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-channels'](params)
          .collaborators(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
